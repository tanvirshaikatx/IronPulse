const fs = require("fs");
const path = require("path");
const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const serviceAccountPath = path.resolve(
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
    path.join(__dirname, "..", "serviceAccount.json")
);

if (!fs.existsSync(serviceAccountPath)) {
    throw new Error(
        "Firebase Admin credentials not found. Download a Firebase service-account JSON key " +
        "and either save it as server/serviceAccount.json or set FIREBASE_SERVICE_ACCOUNT_PATH " +
        "to its absolute path."
    );
}

const serviceAccount = require(serviceAccountPath);
const app = getApps()[0] || initializeApp({
    credential: cert(serviceAccount),
});

module.exports = {
    auth: () => getAuth(app),
};
