const express = require("express");
const serviceController = require("../controllers/serviceController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES, SERVICE_CATEGORIES } = require("../utils/constants");

const router = express.Router();

router.get("/", serviceController.getServices);
router.get("/:id", serviceController.getServiceById);

router.post("/", authenticateJWT, requireRoles(ROLES.SERVICE_PROVIDER, ROLES.ADMIN), validate({
  body: {
    category: { required: true, type: "string", enum: SERVICE_CATEGORIES },
    title: { required: true, type: "string", minLength: 3 },
    price: { required: true, type: "number", min: 1 },
    description: { required: true, type: "string", minLength: 10 },
    availability: { type: "string" },
  },
}), serviceController.createService);

router.put("/:id", authenticateJWT, requireRoles(ROLES.SERVICE_PROVIDER, ROLES.ADMIN), validate({
  body: {
    category: { type: "string", enum: SERVICE_CATEGORIES },
    title: { type: "string", minLength: 3 },
    price: { type: "number", min: 1 },
    description: { type: "string", minLength: 10 },
    availability: { type: "string" },
  },
}), serviceController.updateService);

router.delete("/:id", authenticateJWT, requireRoles(ROLES.SERVICE_PROVIDER, ROLES.ADMIN), serviceController.deleteService);

module.exports = router;
