const admin = require("firebase-admin");
const { logger } = require("../utils/logger");

const parsePrivateKey = (key) => key && key.replace(/\\n/g, "\n");

const getCredential = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
    const json = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, "base64").toString("utf8");
    return admin.credential.cert(JSON.parse(json));
  }

  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    return admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: parsePrivateKey(process.env.FIREBASE_PRIVATE_KEY),
    });
  }

  return admin.credential.applicationDefault();
};

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: getCredential(),
    });
    logger.info("Firebase Admin SDK initialized");
  } catch (error) {
    logger.warn("Firebase Admin SDK could not initialize with explicit credentials. Falling back to default app initialization.");
    admin.initializeApp();
  }
}

const db = admin.firestore();
const auth = admin.auth();
const FieldValue = admin.firestore.FieldValue;

module.exports = {
  admin,
  db,
  auth,
  FieldValue,
};
