const disputeService = require("../services/disputeService");
const asyncHandler = require("../middleware/asyncHandler");
const { apiSuccess } = require("../utils/response");

const createDispute = asyncHandler(async (req, res) => {
  const dispute = await disputeService.createDispute(req.user.uid, req.body);
  apiSuccess(res, {
    statusCode: 201,
    message: "Dispute created",
    data: dispute,
  });
});

const getDisputes = asyncHandler(async (req, res) => {
  const disputes = await disputeService.listDisputes();
  apiSuccess(res, {
    message: "Disputes fetched",
    data: disputes,
  });
});

const resolveDispute = asyncHandler(async (req, res) => {
  const dispute = await disputeService.resolveDispute(req.params.id, req.body.resolution);
  apiSuccess(res, {
    message: "Dispute resolved",
    data: dispute,
  });
});

module.exports = {
  createDispute,
  getDisputes,
  resolveDispute,
};
