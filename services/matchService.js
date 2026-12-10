import Match from "../models/Match.js";
import Request from "../models/Request.js";

const PUBLIC_USER = "nome summonerProfile reputationScore role";

const createMatch = async (userId, data) => {
    const activeMatchExists = await Match.findOne({
        creatorId: userId,
        status: { $in: ["open", "full"] }
    });

    if (activeMatchExists) {
        const error = new Error("Você já possui uma sala ativa");
        error.statusCode = 400;
        throw error;
    }

    const { title, description, gameMode, minElo, requiredRoles, totalSlots } = data;

    const isAram = gameMode?.toUpperCase() === "ARAM";

    if (!isAram && !minElo) {
        const error = new Error("O elo mínimo é obrigatório para este modo de jogo");
        error.statusCode = 400;
        throw error;
    }

    if (totalSlots < 2) {
        const error = new Error("A sala precisa ter pelo menos 2 vagas");
        error.statusCode = 400;
        throw error;
    }

    const normalizedRoles = isAram ? [] : requiredRoles || [];

    const match = await Match.create({
        creatorId: userId,
        title,
        description,
        gameMode,
        minElo: isAram ? null : minElo,
        requiredRoles: normalizedRoles,
        totalSlots,
        participants: [userId],
    });
    return match;
};

const getAllMatches = async (filters = {}) => {
    const query = {};
    if (filters.gameMode) query.gameMode = filters.gameMode;
    if (filters.minElo) query.minElo = filters.minElo;
    if (filters.status) query.status = filters.status;
    if (filters.role) query.requiredRoles = filters.role;
    if (filters.search) {
        query.$or = [
            { title: { $regex: filters.search, $options: "i" } },
            { description: { $regex: filters.search, $options: "i" } },
        ];
    }
    return Match.find(query)
        .populate("creatorId", PUBLIC_USER)
        .populate("participants", PUBLIC_USER)
        .sort({ createdAt: -1 });
};

const getmatchesById = async (id) => {
    const match = await Match.findById(id)
        .populate("creatorId", PUBLIC_USER)
        .populate("participants", PUBLIC_USER);

    if (!match) {
        const error = new Error("Sala não encontrada");
        error.statusCode = 404;
        throw error;
    }

    return match;
};

const updateMatch = async (id, data, userId) => {
    const match = await Match.findById(id);

    if (!match) {
        const error = new Error("Sala não encontrada para atualização");
        error.statusCode = 404;
        throw error;
    }

    if (String(userId) !== String(match.creatorId)) {
        const error = new Error("Apenas o criador pode editar a sala");
        error.statusCode = 403;
        throw error;
    }

    const { creatorId, participants, status, ...safeData } = data;

    const finalMode = (safeData.gameMode ?? match.gameMode)?.toUpperCase();
    const isAram = finalMode === "ARAM";

    if (isAram) {
        safeData.minElo = null;
        safeData.requiredRoles = [];
    } else if (!safeData.minElo && !match.minElo) {
        const error = new Error("O elo mínimo é obrigatório para este modo de jogo");
        error.statusCode = 400;
        throw error;
    }

    const updated = await Match.findByIdAndUpdate(id, safeData, {
        new: true,
        runValidators: false,
    });

    return updated;
};

const updateMatchStatus = async (id, status, userId) => {
    const match = await Match.findById(id);

    if (!match) {
        const error = new Error("Sala não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (String(userId) !== String(match.creatorId)) {
        const error = new Error("Apenas o criador pode alterar o status da sala");
        error.statusCode = 403;
        throw error;
    }

    const updateStatus = await Match.findByIdAndUpdate(
        id,
        { status: status },
        { new: true, runValidators: true }
    );

    if (status === "canceled") {
        await Request.updateMany(
            { matchId: id, status: "pending" },
            { status: "rejected" }
        );
    }

    return updateStatus;
};

const deleteMatch = async (id, userId, userRole) => {
    const match = await Match.findById(id);

    if (!match) {
        const error = new Error("Sala não encontrada");
        error.statusCode = 404;
        throw error;
    }

    if (String(userId) !== String(match.creatorId) && userRole !== "admin") {
        const error = new Error("Apenas o criador ou um admin pode excluir a sala");
        error.statusCode = 403;
        throw error;
    }

    await Match.findByIdAndDelete(id);
    return match;
};

const deleteParticipants = async (id, targetUserId, requesterId) => {
    const match = await Match.findById(id);

    if (!match) {
        const error = new Error("Sala não encontrada");
        error.statusCode = 404;
        throw error;
    }

    const isCreator = String(requesterId) === String(match.creatorId);
    const isLeaving = String(requesterId) === String(targetUserId);
    if (!isCreator && !isLeaving) {
        const error = new Error("Usuario não pode mexer na sala");
        error.statusCode = 403;
        throw error;
    }

    const updatedMatch = await Match.findByIdAndUpdate(
        id,
        { $pull: { participants: targetUserId } },
        { new: true }
    );

    if (updatedMatch.status === "full" && updatedMatch.participants.length < updatedMatch.totalSlots) {
        updatedMatch.status = "open";
        await updatedMatch.save();
    }

    await Request.updateMany(
        { matchId: id, applicantId: targetUserId, status: "accepted" },
        { status: "canceled" }
    );

    return updatedMatch;
};

export default {
    createMatch,
    getAllMatches,
    getmatchesById,
    updateMatch,
    updateMatchStatus,
    deleteMatch,
    deleteParticipants
};
