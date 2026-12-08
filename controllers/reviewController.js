import reviewService from "../services/reviewService.js";

const createReview = async (req, res, next) => {
  try {
    const reviewerId =
      req.user?.id || req.user?._id || req.userId || req.body.reviewerId;

    const review = await reviewService.createReview(reviewerId, req.body);

    res.status(201).json({
      message: "Avaliação enviada com sucesso",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const getUserReviews = async (req, res, next) => {
  try {
    const result = await reviewService.getUserReviews(req.params.id);

    res.status(200).json({
      message: "Avaliações consultadas com sucesso",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createReview,
  getUserReviews,
};