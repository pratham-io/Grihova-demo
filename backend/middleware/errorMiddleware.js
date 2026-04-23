const { apiError } = require("../utils/response");
const { logger } = require("../utils/logger");

const notFoundHandler = (req, res) => {
  apiError(res, {
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;

  logger.error(error.message, {
    statusCode,
    method: req.method,
    path: req.originalUrl,
  });

  if (process.env.NODE_ENV !== "production" && error.stack) {
    console.error(error.stack);
  }

  apiError(res, {
    statusCode,
    message: statusCode === 500 ? "Internal server error" : error.message,
    errors: error.errors,
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
