const express = require("express");
const userController = require("../controllers/userController");
const { authenticateJWT } = require("../middleware/authMiddleware");
const { requireRoles, requireSelfOrAdmin } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validateMiddleware");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.use(authenticateJWT);

router.get("/", requireRoles(ROLES.ADMIN), userController.getUsers);

router.put("/verify", requireRoles(ROLES.ADMIN), validate({
  body: {
    userId: { required: true, type: "string" },
    verified: { required: true, type: "boolean" },
  },
}), userController.verifyUser);

router.get("/:id", requireSelfOrAdmin("id"), userController.getUserById);

router.put("/:id", requireSelfOrAdmin("id"), validate({
  body: {
    name: { type: "string" },
    phone: { type: "string" },
    city: { type: "string" },
    avatarUrl: { type: "string" },
    serviceArea: { type: "string" },
  },
}), userController.updateUser);

module.exports = router;
