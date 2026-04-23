const firestore = require("./firestoreService");
const userService = require("./userService");
const bookingService = require("./bookingService");
const ApiError = require("../utils/ApiError");
const { BOOKING_STATUS, ROLES } = require("../utils/constants");

const getAnalytics = async () => {
  const [
    userCount,
    providerCount,
    serviceCount,
    bookingCount,
    pendingBookingCount,
    completedBookingCount,
    disputeCount,
  ] = await Promise.all([
    firestore.countCollection("users"),
    firestore.countCollection("users", [["role", "==", ROLES.SERVICE_PROVIDER]]),
    firestore.countCollection("services"),
    firestore.countCollection("bookings"),
    firestore.countCollection("bookings", [["status", "==", BOOKING_STATUS.PENDING]]),
    firestore.countCollection("bookings", [["status", "==", BOOKING_STATUS.COMPLETED]]),
    firestore.countCollection("disputes"),
  ]);

  return {
    users: userCount,
    providers: providerCount,
    services: serviceCount,
    bookings: {
      total: bookingCount,
      pending: pendingBookingCount,
      completed: completedBookingCount,
    },
    disputes: disputeCount,
  };
};

const verifyProvider = async (providerId, verified) => {
  const user = await userService.getUserById(providerId);
  if (!user) {
    throw new ApiError(404, "Provider not found");
  }
  if (user.role !== ROLES.SERVICE_PROVIDER) {
    throw new ApiError(400, "Only service providers can be verified through this endpoint");
  }
  return userService.verifyUser(providerId, verified);
};

module.exports = {
  getUsers: userService.listUsers,
  verifyProvider,
  getBookings: bookingService.listBookings,
  getAnalytics,
};
