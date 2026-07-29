const fs = require("fs");
const path = require("path");
const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

let serviceAccount;

// Vercel environment variables cannot point to a local service-account file.
// Store the complete Firebase key JSON in FIREBASE_SERVICE_ACCOUNT instead.
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
} else {
    const serviceAccountPath = path.resolve(
        process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
        path.join(__dirname, "..", "serviceAccount.json")
    );

    if (!fs.existsSync(serviceAccountPath)) {
        throw new Error(
            "Firebase Admin credentials not found. Set FIREBASE_SERVICE_ACCOUNT on Vercel, " +
            "or save a local server/serviceAccount.json key for development."
        );
    }
    serviceAccount = require(serviceAccountPath);
}
const app = getApps()[0] || initializeApp({
    credential: cert(serviceAccount),
});

module.exports = {
    auth: () => getAuth(app),
};
