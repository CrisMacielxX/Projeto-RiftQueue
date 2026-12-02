import express from "express";
import matchController from "../controllers/matchController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, matchController.createMatch)

export default router;