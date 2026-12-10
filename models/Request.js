import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
    {
        matchId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },

        applicantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        requestedRole: {
            type: String,
            required: false,
            default: null
        },

        champion: {
            type: String,
            required: false
        },

        message: {
            type: String,
            required: false
        },

        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "canceled"],
            default: "pending",
            required: true,
        },
    },
    {
        timestamps: true,
        collection: "request"
    }
);

export default mongoose.model("Request", RequestSchema);
