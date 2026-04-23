const firestore = require("./firestoreService");
const serviceService = require("./serviceService");
const ApiError = require("../utils/ApiError");
const { BOOKING_STATUS } = require("../utils/constants");

const COLLECTION = "bookings";
const allowedStatuses = Object.values(BOOKING_STATUS);

const createBooking = async (userId, data) => {
  const service = await serviceService.getServiceById(data.serviceId);

  return firestore.createDocument(COLLECTION, {
    userId,
    providerId: service.providerId,
    serviceId: service.id,
    date: data.date,
    address: data.address,
    notes: data.notes || "",
    price: service.price,
    status: BOOKING_STATUS.PENDING,
  });
};

const getBookingById = async (id) => {
  const booking = await firestore.getDocument(COLLECTION, id);
  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }
  return booking;
};

const listBookingsByUser = async (userId) => firestore.listCollection(COLLECTION, {
  where: [["userId", "==", userId]],
  orderBy: { field: "createdAt", direction: "desc" },
});

const listBookingsByProvider = async (providerId) => firestore.listCollection(COLLECTION, {
  where: [["providerId", "==", providerId]],
  orderBy: { field: "createdAt", direction: "desc" },
});

const listBookings = async () => firestore.listCollection(COLLECTION, {
  orderBy: { field: "createdAt", direction: "desc" },
  limit: 100,
});

const updateBookingStatus = async (id, status) => {
  if (!allowedStatuses.includes(status)) {
    throw new ApiError(400, `Invalid booking status: ${status}`);
  }
  await getBookingById(id);
  return firestore.updateDocument(COLLECTION, id, { status });
};

module.exports = {
  createBooking,
  getBookingById,
  listBookingsByUser,
  listBookingsByProvider,
  listBookings,
  updateBookingStatus,
};
