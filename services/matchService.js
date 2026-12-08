import Match from "../models/Match.js";

const createMatch = async (userId, data) => {
    const activeMatchExists = await Match.findOne({
        creatorId: userId,
        status: { $in: ["open", "full"] }
    })

    if (activeMatchExists) {
        const error = new Error("Você já possui uma sala ativa")
        error.statusCode = 400
        throw error
    }

    const { title, description, gameMode, minElo, requiredRoles, totalSlots } = data

    if (totalSlots < 2) {
        const error = new Error("A sala precisa ter pelo menos 2 vagas")
        error.statusCode = 400
        throw error
    }

    const match = await Match.create({
        creatorId: userId,
        title,
        description,
        gameMode,
        minElo,
        requiredRoles,
        totalSlots,
        participants: [userId],
    })

    return match
}

const getAllMatches = async () => {
    return Match.find()
}

const getmatchesById = async (id) => {
    const match = await Match.findById(id)

    if (!match) {
        const error = new Error("Sala não encontrada")
        error.statusCode = 404
        throw error
    }

    return match
}

const updateMatch = async (id, data) => {
    const match = await Match.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!match) {
        const error = new Error("Sala não encontrada para atualização")
        error.statusCode = 404
        throw error
    }

    return match

}

const updateMatchStatus = async (id, status, userId) => {

    const match = await Match.findOne({ id })

    if (userId !== match.creatorId) {
        const error = new Error("Usuario não pode alterar a sala")
        error.statusCode = 404
        throw error
    }

    const updateStatus = await Match.findByIdAndUpdate(
        id,
        { status: status },
        { new: true, runValidators: true }
    );

    if (!updateStatus) {
        const error = new Error("Sala não encontrada");
        error.statusCode = 404;
        throw error;
    }

    return updateStatus;
};

const deleteMatch = async (id) => {
    const match = await Match.findByIdAndDelete(id)

    if (!match) {
        const error = new Error("Sala não encontrada")
        error.statusCode = 404
        throw error
    }

    return match
}

const deleteParticipants = async (id, targetUserId, requesterId) => {
  const match = await Match.findById(id)

  if (!match) {
    const error = new Error("Sala não encontrada")
    error.statusCode = 404
    throw error
  }

  if (String(requesterId) !== String(match.creatorId)) {
    const error = new Error("Usuario não pode mexer na sala")
    error.statusCode = 403
    throw error
  }

  const updatedMatch = await Match.findByIdAndUpdate(
    id,
    { $pull: { participants: targetUserId } },
    { new: true }
  )

  return updatedMatch
}

export default {
    createMatch,
    getAllMatches,
    getmatchesById,
    updateMatch,
    updateMatchStatus,
    deleteMatch,
    deleteParticipants
};