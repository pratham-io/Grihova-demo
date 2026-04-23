const reviewService = require("../services/reviewService");
const asyncHandler = require("../middleware/asyncHandler");
const { apiSuccess } = require("../utils/response");

const createReview = asyncHandler(async (req, res) => {
  const review = await reviewService.createReview(req.user.uid, req.body);
  apiSuccess(res, {
    statusCode: 201,
    message: "Review submitted",
    data: review,
  });
});

const getProviderReviews = asyncHandler(async (req, res) => {
  const reviews = await reviewService.listReviewsByProvider(req.params.providerId);
  apiSuccess(res, {
    message: "Reviews fetched",
    data: reviews,
  });
});

module.exports = {
  createReview,
  getProviderReviews,
};
