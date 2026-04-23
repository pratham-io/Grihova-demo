const ApiError = require("../utils/ApiError");

const validators = {
  string: (value) => typeof value === "string",
  number: (value) => typeof value === "number" && Number.isFinite(value),
  boolean: (value) => typeof value === "boolean",
  object: (value) => value && typeof value === "object" && !Array.isArray(value),
};

const sanitizeValue = (value) => {
  if (typeof value === "string") {
    return value.trim();
  }
  return value;
};

const validateField = (field, value, rules) => {
  const errors = [];
  const sanitized = sanitizeValue(value);

  if (rules.required && (sanitized === undefined || sanitized === null || sanitized === "")) {
    errors.push(`${field} is required`);
    return errors;
  }

  if (sanitized === undefined || sanitized === null || sanitized === "") {
    return errors;
  }

  if (rules.type && validators[rules.type] && !validators[rules.type](sanitized)) {
    errors.push(`${field} must be a ${rules.type}`);
  }

  if (rules.enum && !rules.enum.includes(sanitized)) {
    errors.push(`${field} must be one of: ${rules.enum.join(", ")}`);
  }

  if (rules.min !== undefined && sanitized < rules.min) {
    errors.push(`${field} must be at least ${rules.min}`);
  }

  if (rules.max !== undefined && sanitized > rules.max) {
    errors.push(`${field} must be no more than ${rules.max}`);
  }

  if (rules.minLength !== undefined && String(sanitized).length < rules.minLength) {
    errors.push(`${field} must be at least ${rules.minLength} characters`);
  }

  if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(sanitized))) {
    errors.push(`${field} must be a valid email address`);
  }

  return errors;
};

const validate = (schema = {}) => (req, res, next) => {
  const errors = [];

  ["body", "query", "params"].forEach((source) => {
    if (!schema[source]) {
      return;
    }

    Object.entries(schema[source]).forEach(([field, rules]) => {
      if (req[source][field] !== undefined) {
        req[source][field] = sanitizeValue(req[source][field]);
      }
      errors.push(...validateField(field, req[source][field], rules));
    });
  });

  if (errors.length) {
    return next(new ApiError(400, "Validation failed", errors));
  }

  return next();
};

module.exports = {
  validate,
};
