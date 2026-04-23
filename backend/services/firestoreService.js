const { db, FieldValue } = require("../config/firebase");

const withId = (snapshot) => {
  if (!snapshot.exists) {
    return null;
  }
  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};

const listCollection = async (collectionName, options = {}) => {
  let query = db.collection(collectionName);

  if (options.where) {
    options.where.forEach(([field, operator, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query = query.where(field, operator, value);
      }
    });
  }

  if (options.orderBy) {
    query = query.orderBy(options.orderBy.field, options.orderBy.direction || "desc");
  }

  if (options.limit) {
    query = query.limit(Number(options.limit));
  }

  const snapshot = await query.get();
  return snapshot.docs.map((doc) => withId(doc));
};

const getDocument = async (collectionName, id) => {
  const snapshot = await db.collection(collectionName).doc(id).get();
  return withId(snapshot);
};

const createDocument = async (collectionName, data, id = null) => {
  const payload = {
    ...data,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (id) {
    await db.collection(collectionName).doc(id).set(payload, { merge: true });
    return getDocument(collectionName, id);
  }

  const reference = await db.collection(collectionName).add(payload);
  return getDocument(collectionName, reference.id);
};

const updateDocument = async (collectionName, id, data) => {
  await db.collection(collectionName).doc(id).set({
    ...data,
    updatedAt: FieldValue.serverTimestamp(),
  }, { merge: true });
  return getDocument(collectionName, id);
};

const deleteDocument = async (collectionName, id) => {
  await db.collection(collectionName).doc(id).delete();
  return { id };
};

const countCollection = async (collectionName, where = []) => {
  let query = db.collection(collectionName);
  where.forEach(([field, operator, value]) => {
    query = query.where(field, operator, value);
  });

  const snapshot = await query.count().get();
  return snapshot.data().count;
};

module.exports = {
  db,
  listCollection,
  getDocument,
  createDocument,
  updateDocument,
  deleteDocument,
  countCollection,
};
