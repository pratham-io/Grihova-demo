const firestore = require("./firestoreService");
const bookingService = require("./bookingService");
const ApiError = require("../utils/ApiError");
const { DISPUTE_STATUS } = require("../utils/constants");

const COLLECTION = "disputes";

const createDispute = async (userId, data) => {
  const booking = await bookingService.getBookingById(data.bookingId);

  if (booking.userId !== userId) {
    throw new ApiError(403, "You can only raise disputes for your own bookings");
  }

  return firestore.createDocument(COLLECTION, {
    userId,
    bookingId: data.bookingId,
    issue: data.issue,
    status: DISPUTE_STATUS.OPEN,
  });
};

const listDisputes = async () => firestore.listCollection(COLLECTION, {
  orderBy: { field: "createdAt", direction: "desc" },
  limit: 100,
});

const resolveDispute = async (id, resolution) => {
  const dispute = await firestore.getDocument(COLLECTION, id);
  if (!dispute) {
    throw new ApiError(404, "Dispute not found");
  }

  return firestore.updateDocument(COLLECTION, id, {
    status: DISPUTE_STATUS.RESOLVED,
    resolution,
    resolvedAt: new Date().toISOString(),
  });
};

module.exports = {
  createDispute,
  listDisputes,
  resolveDispute,
};
