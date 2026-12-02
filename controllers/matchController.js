import matchService from "../services/matchService.js";

const createMatch = async (req, res, next) => {
        try {
        const match = await matchService.createMatch(req.body)

        res.status(201).json({
            message: "Partida criada com sucesso",
            data: match,
        })

    } catch (error) {
        next(error)
        next(error)
    }
}

export default {
    createMatch,
};