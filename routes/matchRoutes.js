import express from "express";
import matchController from "../controllers/matchController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, matchController.createMatch)
router.get("/", authMiddleware, matchController.getAllMatches)
router.get("/:id", authMiddleware, matchController.getmatchesById)
router.put("/:id", authMiddleware, matchController.updateMatch)
router.patch("/:id/status", authMiddleware, matchController.updateMatchStatus)
router.delete("/:id", authMiddleware, matchController.deleteMatch)
router.delete("/:id/participants/:userId ", authMiddleware, matchController.deleteParticipants)

export default router;