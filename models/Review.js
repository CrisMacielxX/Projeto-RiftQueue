import mongoose from "mongoose"

const ReviewSchema = new mongoose.Schema(
    {
        matchId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },

        reviewerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        reviewedId: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },
        ],

        rating: {
            type: Number,
            min: 1,
            max: 5,
            required: true
        },

        comment: {
            type: String,
            required: false,
            trim: true
        },
    },
    {
        timestamps: true,
        collection: "Review"
    }
)

export default mongoose.model("Review", ReviewSchema)