const serviceService = require("../services/serviceService");
const asyncHandler = require("../middleware/asyncHandler");
const ApiError = require("../utils/ApiError");
const { apiSuccess } = require("../utils/response");

const assertServiceOwner = (req, service) => {
  if (req.user.role !== "admin" && service.providerId !== req.user.uid) {
    throw new ApiError(403, "You can only manage your own services");
  }
};

const getServices = asyncHandler(async (req, res) => {
  const services = await serviceService.listServices(req.query);
  apiSuccess(res, {
    message: "Services fetched",
    data: services,
  });
});

const getServiceById = asyncHandler(async (req, res) => {
  const service = await serviceService.getServiceById(req.params.id);
  apiSuccess(res, {
    message: "Service fetched",
    data: service,
  });
});

const createService = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(req.user.uid, req.body);
  apiSuccess(res, {
    statusCode: 201,
    message: "Service created",
    data: service,
  });
});

const updateService = asyncHandler(async (req, res) => {
  const existing = await serviceService.getServiceById(req.params.id);
  assertServiceOwner(req, existing);
  const service = await serviceService.updateService(req.params.id, req.body);

  apiSuccess(res, {
    message: "Service updated",
    data: service,
  });
});

const deleteService = asyncHandler(async (req, res) => {
  const existing = await serviceService.getServiceById(req.params.id);
  assertServiceOwner(req, existing);
  const deleted = await serviceService.deleteService(req.params.id);

  apiSuccess(res, {
    message: "Service deleted",
    data: deleted,
  });
});

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
