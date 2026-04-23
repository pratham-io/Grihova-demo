const express = require("express");
const disputeController = require("../controllers/disputeController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.use(authenticateJWT);

router.post("/", requireRoles(ROLES.CUSTOMER, ROLES.ADMIN), validate({
  body: {
    bookingId: { required: true, type: "string" },
    issue: { required: true, type: "string", minLength: 10 },
  },
}), disputeController.createDispute);

router.get("/", requireRoles(ROLES.ADMIN), disputeController.getDisputes);

router.put("/:id/resolve", requireRoles(ROLES.ADMIN), validate({
  body: {
    resolution: { required: true, type: "string", minLength: 5 },
  },
}), disputeController.resolveDispute);

module.exports = router;
