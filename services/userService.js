import User from "../models/User.js"

const getMe = async () => {
    return User.find()

}

const updateMe = async (userId, data) => {
    delete data.role
    delete data.ativo
    delete data.password

    if (data.email) {
        const emailExists = await User.findOne({
            email: data.email,
            _id: { $ne: userId }
        })

        if (emailExists) {
            throw new Error("Já existe um usuario com este email")
        }
    }

    const user = await User.findByIdAndUpdate(userId, data, {
        new: true,
        runValidators: true
    })

    return user
}

const getUser = async () => {
    return User.find()
}

const updateUserAvailability = async (id, ativo) => {
    const updateUser = await User.findByIdAndUpdate(
        id,
        {ativo: ativo},
        {new: true, runValidators: true}
    )

    if (!updateUser) {
        const error = new Error("Usuario não encontrado")
        error.status = 404
        throw error
    }

    return updateUser
}

export default {
    getMe,
    updateMe,
    getUser,
    updateUserAvailability,
}