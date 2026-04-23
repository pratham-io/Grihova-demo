const userService = require("../services/userService");
const asyncHandler = require("../middleware/asyncHandler");
const ApiError = require("../utils/ApiError");
const { apiSuccess } = require("../utils/response");

const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.listUsers();
  apiSuccess(res, {
    message: "Users fetched",
    data: users,
  });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  apiSuccess(res, {
    message: "User fetched",
    data: user,
  });
});

const updateUser = asyncHandler(async (req, res) => {
  const allowedFields = ["name", "phone", "city", "avatarUrl", "serviceArea"];
  const payload = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowedFields.includes(key)));
  const user = await userService.updateUser(req.params.id, payload);

  apiSuccess(res, {
    message: "User updated",
    data: user,
  });
});

const verifyUser = asyncHandler(async (req, res) => {
  const user = await userService.verifyUser(req.body.userId, req.body.verified);
  apiSuccess(res, {
    message: "User verification updated",
    data: user,
  });
});

module.exports = {
  getUsers,
  getUserById,
  updateUser,
  verifyUser,
};
