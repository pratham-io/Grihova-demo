const jwt = require("jsonwebtoken");
const { auth } = require("../config/firebase");
const userService = require("./userService");
const ApiError = require("../utils/ApiError");
const { ROLES } = require("../utils/constants");

const allowedRegistrationRoles = [ROLES.CUSTOMER, ROLES.SERVICE_PROVIDER];

const verifyFirebaseToken = async (firebaseIdToken) => {
  if (!firebaseIdToken) {
    throw new ApiError(400, "firebaseIdToken is required");
  }

  try {
    return auth.verifyIdToken(firebaseIdToken);
  } catch (error) {
    throw new ApiError(401, "Invalid Firebase Auth token");
  }
};

const generateSessionToken = (user) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new ApiError(500, "JWT_SECRET is not configured");
  }

  return jwt.sign({
    uid: user.id,
    email: user.email,
    role: user.role,
    verified: Boolean(user.verified),
  }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const register = async ({ firebaseIdToken, name, role = ROLES.CUSTOMER }) => {
  if (!allowedRegistrationRoles.includes(role)) {
    throw new ApiError(400, "Users can only register as customer or service_provider");
  }

  const decoded = await verifyFirebaseToken(firebaseIdToken);
  const user = await userService.upsertUser(decoded.uid, {
    name: name || decoded.name || "Marketplace user",
    email: decoded.email,
    role,
    verified: role === ROLES.CUSTOMER,
    firebaseUid: decoded.uid,
  });

  return {
    user,
    token: generateSessionToken(user),
  };
};

const login = async ({ firebaseIdToken }) => {
  const decoded = await verifyFirebaseToken(firebaseIdToken);
  let user = await userService.getUserById(decoded.uid);

  if (!user) {
    user = await userService.upsertUser(decoded.uid, {
      name: decoded.name || "Marketplace user",
      email: decoded.email,
      role: ROLES.CUSTOMER,
      verified: true,
      firebaseUid: decoded.uid,
    });
  }

  return {
    user,
    token: generateSessionToken(user),
  };
};

module.exports = {
  register,
  login,
  verifyFirebaseToken,
  generateSessionToken,
};
