import express from "express";
import requestController from "../controllers/requestController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/:id/matches", authMiddleware, requestController.createdRequest)
router.get("/:id/matches", authMiddleware, requestController.getRequest)
router.patch("/:id", authMiddleware, requestController.updateRequestStatus)

export default router;