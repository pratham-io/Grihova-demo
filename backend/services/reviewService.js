const firestore = require("./firestoreService");
const ApiError = require("../utils/ApiError");

const COLLECTION = "reviews";

const createReview = async (userId, data) => {
  const rating = Number(data.rating);

  if (rating < 1 || rating > 5) {
    throw new ApiError(400, "Rating must be between 1 and 5");
  }

  return firestore.createDocument(COLLECTION, {
    userId,
    providerId: data.providerId,
    bookingId: data.bookingId || null,
    rating,
    comment: data.comment || "",
  });
};

const listReviewsByProvider = async (providerId) => firestore.listCollection(COLLECTION, {
  where: [["providerId", "==", providerId]],
  orderBy: { field: "createdAt", direction: "desc" },
});

module.exports = {
  createReview,
  listReviewsByProvider,
};
