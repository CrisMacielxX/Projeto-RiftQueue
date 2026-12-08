import express from "express";
import reviewController from "../controllers/reviewController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, reviewController.createReview);
router.get("/:id", authMiddleware, reviewController.getUserReviews);

export default router;