import mongoose from "mongoose";
import Review from "../models/Review.js";
import User from "../models/User.js";
import Match from "../models/Match.js";

const createReview = async (reviewerId, data) => {
  const { matchId, reviewedId, rating, comment } = data;

  if (!reviewerId) {
    const error = new Error("Utilizador avaliador não identificado");
    error.statusCode = 401;
    throw error;
  }

  const reviewedList = Array.isArray(reviewedId)
    ? reviewedId
    : reviewedId
      ? [reviewedId]
      : [];

  if (!matchId || reviewedList.length === 0 || rating === undefined) {
    const error = new Error("matchId, reviewedId e rating são obrigatórios");
    error.statusCode = 400;
    throw error;
  }

  const numericRating = Number(rating);
  if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
    const error = new Error("A nota deve estar entre 1 e 5");
    error.statusCode = 400;
    throw error;
  }

  const invalidTarget = reviewedList.some(
    (id) => !mongoose.Types.ObjectId.isValid(id)
  );
  if (invalidTarget) {
    const error = new Error("Um ou mais IDs em reviewedId são inválidos");
    error.statusCode = 400;
    throw error;
  }

  const selfReview = reviewedList.some(
    (id) => String(id) === String(reviewerId)
  );
  if (selfReview) {
    const error = new Error("Não podes avaliar a ti próprio");
    error.statusCode = 400;
    throw error;
  }

  const match = await Match.findById(matchId);
  if (!match) {
    const error = new Error("Partida não encontrada");
    error.statusCode = 404;
    throw error;
  }

  if (match.status !== "finished") {
    const error = new Error("Só é possível avaliar após a partida ser finalizada");
    error.statusCode = 400;
    throw error;
  }

  const review = await Review.create({
    matchId,
    reviewerId,
    reviewedId: reviewedList,
    rating: numericRating,
    comment,
  });

  for (const targetId of reviewedList) {
    const all = await Review.find({ reviewedId: targetId });
    const average = Number(
      (all.reduce((sum, item) => sum + Number(item.rating), 0) / all.length).toFixed(1)
    );
    await User.findByIdAndUpdate(targetId, { reputationScore: average });
  }

  return review;
};

const getUserReviews = async (userId) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    const error = new Error("ID de utilizador inválido");
    error.statusCode = 400;
    throw error;
  }

  const reviews = await Review.find({ reviewedId: userId })
    .populate("reviewerId", "nome summonerProfile")
    .populate("matchId", "title gameMode")
    .sort({ createdAt: -1 });

  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? Number(
          (
            reviews.reduce((sum, item) => sum + Number(item.rating), 0) /
            totalReviews
          ).toFixed(1)
        )
      : 0;

  return {
    userId,
    averageRating,
    totalReviews,
    reviews,
  };
};

export default {
  createReview,
  getUserReviews,
};