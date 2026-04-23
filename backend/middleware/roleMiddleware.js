const ApiError = require("../utils/ApiError");

const requireRoles = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, "Authentication required"));
  }

  if (!roles.includes(req.user.role)) {
    return next(new ApiError(403, "You do not have permission to access this resource"));
  }

  return next();
};

const requireSelfOrAdmin = (idParam = "id") => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, "Authentication required"));
  }

  if (req.user.role === "admin" || req.user.uid === req.params[idParam]) {
    return next();
  }

  return next(new ApiError(403, "You can only access your own resource"));
};

module.exports = {
  requireRoles,
  requireSelfOrAdmin,
};
