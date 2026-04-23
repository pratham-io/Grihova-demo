const express = require("express");
const adminController = require("../controllers/adminController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.use(authenticateJWT, requireRoles(ROLES.ADMIN));

router.get("/users", adminController.getUsers);

router.put("/verify-provider", validate({
  body: {
    providerId: { required: true, type: "string" },
    verified: { required: true, type: "boolean" },
  },
}), adminController.verifyProvider);

router.get("/bookings", adminController.getBookings);
router.get("/analytics", adminController.getAnalytics);

module.exports = router;
