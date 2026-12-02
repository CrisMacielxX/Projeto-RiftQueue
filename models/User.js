import mongoose from "mongoose"

const UserSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        reputationScore: {
            type: Number,
            unique: false
        },

        summonerProfile: {
            nick: { type: String },
            elo: { type: String },
            primaryRole: { type: String },
            secondaryRole: { type: String },
            Champion: [{ type: String }]
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },

        ativo: {
            type: Boolean,
            default: true
        },
    },
    {
        timestamps: true,
        collection: "user"
    }
)

export default mongoose.model("User", UserSchema)