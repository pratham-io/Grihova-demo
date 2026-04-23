const express = require("express");
const reviewController = require("../controllers/reviewController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.post("/", authenticateJWT, requireRoles(ROLES.CUSTOMER, ROLES.ADMIN), validate({
  body: {
    providerId: { required: true, type: "string" },
    bookingId: { type: "string" },
    rating: { required: true, type: "number", min: 1, max: 5 },
    comment: { type: "string" },
  },
}), reviewController.createReview);

router.get("/:providerId", reviewController.getProviderReviews);

module.exports = router;
