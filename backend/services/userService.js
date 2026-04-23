const firestore = require("./firestoreService");
const ApiError = require("../utils/ApiError");

const COLLECTION = "users";

const listUsers = async () => firestore.listCollection(COLLECTION, {
  orderBy: { field: "createdAt", direction: "desc" },
});

const getUserById = async (id) => firestore.getDocument(COLLECTION, id);

const upsertUser = async (id, data) => firestore.createDocument(COLLECTION, data, id);

const updateUser = async (id, data) => {
  const user = await getUserById(id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return firestore.updateDocument(COLLECTION, id, data);
};

const verifyUser = async (id, verified = true) => updateUser(id, { verified });

module.exports = {
  listUsers,
  getUserById,
  upsertUser,
  updateUser,
  verifyUser,
};
