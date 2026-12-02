import userService from "../services/userService.js"

const getMe = async (req, res, next) => {
    try {
        res.status(200).json({
            message: "Usuario logado encontrado",
            data: req.user
        })
    } catch (error) {
        next(error)
    }
}

const updateMe = async (req, res, next) => {
    try {
        const user = await userService.updateMe(req.user._id, req.body)

        res.status(200).json({
            message: "Perfil atualizado",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const getUser = async (req, res, next) => {
    try {
        const user = await userService.getUser()

        res.status(200).json({
            message: "Usuarios encontrados com sucesso",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const updateUserAvailability = async (req, res, next) => {
    try {
        const ativo = req.body.ativo
        const updateUser = await userService.updateUserAvailability(
            req.params.id,
            req.body.ativo
        )

        res.status(200).json({
            message:"Usuario atualizado com sucesso",
            data: updateUser
        })

    } catch (error) {
        next(error)
    }
}

export default {
    getMe,
    updateMe,
    getUser,
    updateUserAvailability,
}