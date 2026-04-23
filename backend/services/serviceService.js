const firestore = require("./firestoreService");
const ApiError = require("../utils/ApiError");

const COLLECTION = "services";

const listServices = async (filters = {}) => {
  const where = [];

  if (filters.category) {
    where.push(["category", "==", filters.category]);
  }

  if (filters.providerId) {
    where.push(["providerId", "==", filters.providerId]);
  }

  let services = await firestore.listCollection(COLLECTION, {
    where,
    orderBy: { field: "createdAt", direction: "desc" },
    limit: filters.limit || 50,
  });

  if (filters.maxPrice) {
    services = services.filter((service) => Number(service.price) <= Number(filters.maxPrice));
  }

  if (filters.minRating) {
    services = services.filter((service) => Number(service.rating || 0) >= Number(filters.minRating));
  }

  return services;
};

const getServiceById = async (id) => {
  const service = await firestore.getDocument(COLLECTION, id);
  if (!service) {
    throw new ApiError(404, "Service not found");
  }
  return service;
};

const createService = async (providerId, data) => firestore.createDocument(COLLECTION, {
  providerId,
  category: data.category,
  title: data.title,
  price: Number(data.price),
  description: data.description,
  availability: data.availability || "available",
  rating: 0,
  reviewCount: 0,
});

const updateService = async (id, data) => {
  await getServiceById(id);
  const payload = { ...data };
  if (payload.price !== undefined) {
    payload.price = Number(payload.price);
  }
  return firestore.updateDocument(COLLECTION, id, payload);
};

const deleteService = async (id) => {
  await getServiceById(id);
  return firestore.deleteDocument(COLLECTION, id);
};

module.exports = {
  listServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
