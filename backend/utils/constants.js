const ROLES = {
  CUSTOMER: "customer",
  SERVICE_PROVIDER: "service_provider",
  ADMIN: "admin",
};

const BOOKING_STATUS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

const DISPUTE_STATUS = {
  OPEN: "open",
  IN_REVIEW: "in_review",
  RESOLVED: "resolved",
};

const SERVICE_CATEGORIES = [
  "plumbing",
  "electrical",
  "cleaning",
  "construction",
  "medical",
  "legal",
];

module.exports = {
  ROLES,
  BOOKING_STATUS,
  DISPUTE_STATUS,
  SERVICE_CATEGORIES,
};
