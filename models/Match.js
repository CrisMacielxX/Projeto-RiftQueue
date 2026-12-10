import mongoose from "mongoose"

const MatchSchema = new mongoose.Schema(
    {
        creatorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,

        },

        description: {
            type: String,
            required: true
        },

        gameMode: {
            type: String,
            required: true
        },

        minElo: {
      type: String,
      required: function () {
        return this.gameMode?.toUpperCase() !== "ARAM";
      },
      default: null,
        },

        requiredRoles: {
            type: [String],
            required: true
        },

        totalSlots: {
            type: Number,
            required: true
        },

        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },
        ],

        status: {
            type: String,
            enum: ["open", "full", "finished", "canceled"],
            default: "open",
            required: true,
        },
    },
    {
        timestamps: true,
        collection: "match"
    }
)

export default mongoose.model("Match", MatchSchema)
