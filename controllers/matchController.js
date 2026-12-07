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
        const match = await matchService.getAllMatches()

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
            req.body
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
            req.body.status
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
        const match = await matchService.deleteMatch(req.params.id)

        res.status(200).json({
            message: "Sala deletada com sucesso",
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