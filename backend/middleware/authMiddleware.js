const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");

const getBearerToken = (req) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return null;
  }
  return header.slice(7);
};

const authenticateJWT = (req, res, next) => {
  const token = getBearerToken(req);

  if (!token) {
    return next(new ApiError(401, "Missing bearer token"));
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return next(new ApiError(401, "Invalid or expired token"));
  }
};

module.exports = {
  authenticateJWT,
};
