const express = require("express");
const bookingController = require("../controllers/bookingController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { BOOKING_STATUS, ROLES } = require("../utils/constants");

const router = express.Router();

router.use(authenticateJWT);

router.post("/", requireRoles(ROLES.CUSTOMER, ROLES.ADMIN), validate({
  body: {
    serviceId: { required: true, type: "string" },
    date: { required: true, type: "string" },
    address: { required: true, type: "string", minLength: 5 },
    notes: { type: "string" },
  },
}), bookingController.createBooking);

router.get("/user", requireRoles(ROLES.CUSTOMER, ROLES.ADMIN), bookingController.getUserBookings);
router.get("/provider", requireRoles(ROLES.SERVICE_PROVIDER, ROLES.ADMIN), bookingController.getProviderBookings);

router.put("/:id/status", requireRoles(ROLES.SERVICE_PROVIDER, ROLES.ADMIN), validate({
  body: {
    status: { required: true, type: "string", enum: Object.values(BOOKING_STATUS) },
  },
}), bookingController.updateBookingStatus);

module.exports = router;
