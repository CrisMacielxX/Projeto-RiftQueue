import Request from "../models/Request.js";
import Match from "../models/Match.js";

const createdRequest = async (data) => {
  const { matchId, applicantId, requestedRole, champion, message } = data;

  const match = await Match.findById(matchId);
  if (!match) {
    const error = new Error("Partida não encontrada");
    error.statusCode = 404;
    throw error;
  }

  const isAram = match.gameMode?.toUpperCase() === "ARAM";

  if (!matchId || !applicantId || (!isAram && !requestedRole)) {
    const error = new Error("Informações são obrigatórias");
    error.statusCode = 400;
    throw error;
  }

  if (String(match.creatorId) === String(applicantId)) {
    const error = new Error("O criador não pode solicitar entrada na própria sala");
    error.statusCode = 400;
    throw error;
  }

  if (match.status !== "open") {
    const error = new Error("Essa partida não está aberta para novos jogadores");
    error.statusCode = 400;
    throw error;
  }

  const isParticipant = match.participants.some(
    (participantId) => String(participantId) === String(applicantId)
  );
  if (isParticipant) {
    const error = new Error("Você já está participando desta sala");
    error.statusCode = 400;
    throw error;
  }

  const activeRequest = await Request.findOne({
    matchId,
    applicantId,
    status: "pending",
  });
  if (activeRequest) {
    const error = new Error("Você já tem uma solicitação ativa nesta sala");
    error.statusCode = 400;
    throw error;
  }

  if (!isAram) {
    if (!match.requiredRoles?.includes(requestedRole)) {
      const error = new Error("Esta posição não está disponível nesta sala");
      error.statusCode = 400;
      throw error;
    }

    const roleExist = await Request.findOne({
      matchId,
      requestedRole,
      status: { $in: ["pending", "accepted"] },
    });

    if (roleExist) {
      const error = new Error("Rota já preenchida");
      error.statusCode = 400;
      throw error;
    }
  }

  const request = await Request.create({
    matchId,
    applicantId,
    requestedRole: isAram ? requestedRole || null : requestedRole,
    champion,
    message,
  });

  return request;
};
const getRequest = async (matchId) => {
  const requests = await Request.find({ matchId })
    .populate("applicantId", "nome summonerProfile reputationScore")
    .sort({ createdAt: -1 });

  return requests;
};

const updateRequestStatus = async (id, { status }) => {
  const allowedStatus = ["accepted", "rejected"];

  if (!status || !allowedStatus.includes(status)) {
    const error = new Error("Status inválido. Use 'accepted' ou 'rejected'");
    error.statusCode = 400;
    throw error;
  }

  const request = await Request.findById(id);

  if (!request) {
    const error = new Error("Solicitação não encontrada");
    error.statusCode = 404;
    throw error;
  }

  if (request.status !== "pending") {
    const error = new Error("Essa solicitação já foi respondida");
    error.statusCode = 400;
    throw error;
  }

  if (status === "accepted") {
    const match = await Match.findById(request.matchId);

    if (!match) {
      const error = new Error("Partida não encontrada");
      error.statusCode = 404;
      throw error;
    }

    if (match.status !== "open") {
      const error = new Error("Essa partida não está aberta para novos jogadores");
      error.statusCode = 400;
      throw error;
    }

    const alreadyInMatch = match.participants.some(
      (participantId) => String(participantId) === String(request.applicantId)
    );

    if (!alreadyInMatch) {
      match.participants.push(request.applicantId);
    }

    if (match.participants.length >= match.totalSlots) {
      match.status = "full";
    }

    await match.save();
  }

  request.status = status;
  await request.save();

  return request;
};

export default {
  createdRequest,
  getRequest,
  updateRequestStatus,
};
