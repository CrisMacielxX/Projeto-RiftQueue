import matchService from "../services/matchService.js";

const createMatch = async (req, res, next) => {
    try {
        const userID = req.user.id || req.user._id
        const match = await matchService.createMatch(userID, req.body)

        res.status(201).json({
            message: "Sala criada com sucesso",
            data: match,
        })

    } catch (error) {
        next(error)
    }
}

const getAllMatches = async (req, res, next) => {
    try {
        const match = await matchService.getAllMatches(req.query)

        res.status(201).json({
            message: "Salas encontradas com sucesso",
            data: match
        })

    } catch (error) {
        next(error)
    }
}

const getmatchesById = async (req, res, next) => {
    try {
        const match = await matchService.getmatchesById(req.params.id)

        res.status(200).json({
            message: "Sala encontrada com sucesso",
            data: match
        })

    } catch (error) {
        next(error)
    }
}

const updateMatch = async (req, res, next) => {
    try {
        const matchAtualiazada = await matchService.updateMatch(
            req.params.id,
            req.body,
            req.user.id
        )

        res.status(200).json({
            message: "Sala Atualizada",
            data: matchAtualiazada
        })

    } catch (error) {
        next(error)
    }
}

const updateMatchStatus = async (req, res, next) => {
    try {
        const updateStatus = await matchService.updateMatchStatus(
            req.params.id,
            req.body.status,
            req.user.id || req.user._id
        );

        res.status(200).json({
            message: "Sala atualizada com sucesso",
            data: updateStatus
        })

    } catch (error) {
        next(error)
    }
}

const deleteMatch = async (req, res, next) => {
    try {
        const match = await matchService.deleteMatch(
            req.params.id,
            req.user.id || req.user._id,
            req.user.role
        )

        res.status(200).json({
            message: "Sala deletada com sucesso",
            data: match
        })

    } catch (error) {
        next(error)
    }
}

const deleteParticipants = async (req, res, next) => {
  try {
    const match = await matchService.deleteParticipants(
      req.params.id,
      req.params.userId,
      req.user?.id || req.user?._id || req.userId
    )

    res.status(200).json({
      message: "Usuario deletado com sucesso",
      data: match
    })
  } catch (error) {
    next(error)
  }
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