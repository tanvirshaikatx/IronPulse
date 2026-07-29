const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { MongoClient } = require("mongodb");
const routes = require("../routes/api");

const app = express();
const client = new MongoClient(process.env.MONGODB_URI);
let dbPromise;

function getDb() {
  if (!dbPromise) {
    dbPromise = client.connect().then(() => client.db("ironpulse"));
  }
  return dbPromise;
}

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use(async (req, res, next) => {
  try {
    app.locals.db = await getDb();
    next();
  } catch (error) {
    next(error);
  }
});

app.use("/api", routes);
app.get("/", (_, res) => res.send("IronPulse API Running"));

module.exports = app;