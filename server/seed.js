require("dotenv").config();

const { MongoClient } = require("mongodb");
const admin = require("./utils/firebase");

const client = new MongoClient(process.env.MONGODB_URI);

async function seed() {

  await client.connect();

  const db = client.db("ironpulse");

  // Collections
  const users = db.collection("users");
  const classes = db.collection("classes");
  const forum = db.collection("forum");

  // ---------------- Users ----------------

  const defaultUsers = [

    {
      name: "Admin",
      email: "admin@gmail.com",
      role: "admin",
      image: ""
    },

    {
      name: "Trainer",
      email: "trainer@gmail.com",
      role: "trainer",
      image: ""
    },

    {
      name: "User",
      email: "user@gmail.com",
      role: "member",
      image: ""
    }

  ];

  for (const user of defaultUsers) {

    const exists = await users.findOne({
      email: user.email
    });

    if (!exists) await users.insertOne({ ...user, status: "active", createdAt: new Date() });
    else await users.updateOne({ email: user.email }, { $set: { name: user.name, role: user.role, image: user.image, status: "active" } });
    try { await admin.auth().getUserByEmail(user.email); }
    catch (error) { if (error.code === "auth/user-not-found") await admin.auth().createUser({ email: user.email, password: "Demo123!", displayName: user.name }); else throw error; }

  }

  // ---------------- Classes ----------------

  if ((await classes.countDocuments()) === 0) {

    await classes.insertMany([

      {

        title: "HIIT Workout",

        trainerName: "John",

        trainerEmail: "john@gmail.com",

        category: "Cardio",

        duration: "60 Minutes",

        schedule: "Mon & Wed",

        price: 20,

        availableSeats: 12,

        totalBookings: 150,

        status: "approved",

        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",

        description: "High intensity workout.",

        createdAt: new Date()

      },

      {

        title: "Yoga Flow",

        trainerName: "Sarah",

        trainerEmail: "sarah@gmail.com",

        category: "Yoga",

        duration: "45 Minutes",

        schedule: "Friday",

        price: 18,

        availableSeats: 8,

        totalBookings: 100,

        status: "approved",

        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900",

        description: "Relax body and mind.",

        createdAt: new Date()

      },

      {

        title: "Strength Training",

        trainerName: "David",

        trainerEmail: "david@gmail.com",

        category: "Strength",

        duration: "90 Minutes",

        schedule: "Sunday",

        price: 35,

        availableSeats: 10,

        totalBookings: 230,

        status: "approved",

        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",

        description: "Muscle building.",

        createdAt: new Date()

      }

    ]);

  }

  // ---------------- forum ----------------

  if ((await forum.countDocuments()) === 0) {

    await forum.insertMany([

      {

        title: "Welcome to IronPulse",

        description: "Introduce yourself to the community.",

        author: "Admin",

        createdAt: new Date(),

        likes: 0,

        dislikes: 0

      },

      {

        title: "Fitness Tips",

        description: "Share your best workout routine.",

        author: "Trainer",

        createdAt: new Date(),

        likes: 0,

        dislikes: 0

      }

    ]);

  }

  console.log("✅ Database seeded successfully.");

  process.exit();

}

seed();
