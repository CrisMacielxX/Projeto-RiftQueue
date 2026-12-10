import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"

import matchRoutes from "./routes/matchRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import requestRoutes from "./routes/requestRoutes.js"
import reviewRoutes from "./routes/reviewRoutes.js"
import authRoutes from "./routes/authRoutes.js"


dotenv.config()

const app = express()
const PORT = process.env.PORT || 1998

app.use(cors())

app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({
        status: "online",
        message: "API RiftQueue em execução"
    })
})

app.use("/match", matchRoutes)
app.use("/request", requestRoutes)
app.use("/review", reviewRoutes)
app.use("/auth", authRoutes)
app.use("/user", userRoutes)
app.use((error, req, res, next) => {
    console.log(error.message)

    res.status(error.statusCode || 500).json({
        error: error.message
    })
})

const startServer = async () => {
    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log("Servidor rodando na porta: ", PORT)
        })
    } catch (error) {
        console.log("Erro ao iniciar o servidor: ", error.message)
    }
}

startServer()
