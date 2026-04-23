const authService = require("../services/authService");
const asyncHandler = require("../middleware/asyncHandler");
const { apiSuccess } = require("../utils/response");

const register = asyncHandler(async (req, res) => {
  const session = await authService.register(req.body);
  apiSuccess(res, {
    statusCode: 201,
    message: "Registration successful",
    data: session,
  });
});

const login = asyncHandler(async (req, res) => {
  const session = await authService.login(req.body);
  apiSuccess(res, {
    message: "Login successful",
    data: session,
  });
});

module.exports = {
  register,
  login,
};
