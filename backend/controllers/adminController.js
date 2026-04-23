const adminService = require("../services/adminService");
const asyncHandler = require("../middleware/asyncHandler");
const { apiSuccess } = require("../utils/response");

const getUsers = asyncHandler(async (req, res) => {
  const users = await adminService.getUsers();
  apiSuccess(res, {
    message: "Admin users fetched",
    data: users,
  });
});

const verifyProvider = asyncHandler(async (req, res) => {
  const user = await adminService.verifyProvider(req.body.providerId, req.body.verified);
  apiSuccess(res, {
    message: "Provider verification updated",
    data: user,
  });
});

const getBookings = asyncHandler(async (req, res) => {
  const bookings = await adminService.getBookings();
  apiSuccess(res, {
    message: "Admin bookings fetched",
    data: bookings,
  });
});

const getAnalytics = asyncHandler(async (req, res) => {
  const analytics = await adminService.getAnalytics();
  apiSuccess(res, {
    message: "Analytics fetched",
    data: analytics,
  });
});

module.exports = {
  getUsers,
  verifyProvider,
  getBookings,
  getAnalytics,
};
