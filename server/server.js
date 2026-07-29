require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { MongoClient } = require("mongodb");

const api = require("./routes/api");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

app.use(express.json());

app.use(cookieParser());

const client = new MongoClient(process.env.MONGODB_URI);

async function start() {

    await client.connect();

    console.log("MongoDB Connected");

    app.locals.db = client.db("ironpulse");

    app.use("/", api);

    app.get("/", (_, res) => {
        res.send("IronPulse API Running");
    });

    app.listen(process.env.PORT, () => {

        console.log(
            `Server running on ${process.env.PORT}`
        );

    });

}

start();