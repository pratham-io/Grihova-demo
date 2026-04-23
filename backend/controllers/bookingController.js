const bookingService = require("../services/bookingService");
const asyncHandler = require("../middleware/asyncHandler");
const ApiError = require("../utils/ApiError");
const { apiSuccess } = require("../utils/response");

const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.user.uid, req.body);
  apiSuccess(res, {
    statusCode: 201,
    message: "Booking created",
    data: booking,
  });
});

const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await bookingService.listBookingsByUser(req.user.uid);
  apiSuccess(res, {
    message: "User bookings fetched",
    data: bookings,
  });
});

const getProviderBookings = asyncHandler(async (req, res) => {
  const providerId = req.user.role === "admin" && req.query.providerId ? req.query.providerId : req.user.uid;
  const bookings = await bookingService.listBookingsByProvider(providerId);
  apiSuccess(res, {
    message: "Provider bookings fetched",
    data: bookings,
  });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const existing = await bookingService.getBookingById(req.params.id);

  if (req.user.role !== "admin" && existing.providerId !== req.user.uid) {
    throw new ApiError(403, "Only the assigned provider or admin can update booking status");
  }

  const booking = await bookingService.updateBookingStatus(req.params.id, req.body.status);
  apiSuccess(res, {
    message: "Booking status updated",
    data: booking,
  });
});

module.exports = {
  createBooking,
  getUserBookings,
  getProviderBookings,
  updateBookingStatus,
};
