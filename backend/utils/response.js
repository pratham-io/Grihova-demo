const apiSuccess = (res, { statusCode = 200, message = "Success", data = null, meta = null }) => {
  const body = {
    success: true,
    message,
    data,
  };

  if (meta) {
    body.meta = meta;
  }

  return res.status(statusCode).json(body);
};

const apiError = (res, { statusCode = 500, message = "Internal server error", errors = null }) => {
  const body = {
    success: false,
    message,
  };

  if (errors) {
    body.errors = errors;
  }

  return res.status(statusCode).json(body);
};

module.exports = {
  apiSuccess,
  apiError,
};
