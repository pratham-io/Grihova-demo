const express = require("express");
const authController = require("../controllers/authController");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.post("/register", validate({
  body: {
    firebaseIdToken: { required: true, type: "string", minLength: 10 },
    name: { type: "string" },
    role: { type: "string", enum: [ROLES.CUSTOMER, ROLES.SERVICE_PROVIDER] },
  },
}), authController.register);

router.post("/login", validate({
  body: {
    firebaseIdToken: { required: true, type: "string", minLength: 10 },
  },
}), authController.login);

module.exports = router;
