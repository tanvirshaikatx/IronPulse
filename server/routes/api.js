const express = require("express");
const { ObjectId } = require("mongodb");
const admin = require("../utils/firebase");
const createToken = require("../utils/jwt");
const auth = require("../middleware/auth");

const router = express.Router();
const db = (req) => req.app.locals.db;
const oid = (id) => ObjectId.isValid(id) ? new ObjectId(id) : null;
const currentUser = (req) => db(req).collection("users").findOne({ email: req.user.email });

async function requireRole(req, res, roles) {
  const user = await currentUser(req);
  if (!user || !roles.includes(user.role)) {
    res.status(403).send({ message: "You do not have permission for this action." });
    return null;
  }
  if (user.status === "blocked") {
    res.status(403).send({ message: "Action restricted by Admin." });
    return null;
  }
  return user;
}

router.post("/auth/login", async (req, res) => {
  try {
    const decoded = await admin.auth().verifyIdToken(req.body.token);
    const token = createToken({ email: decoded.email, uid: decoded.uid });
    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 7 * 86400000 });
    res.send({ success: true });
  } catch { res.status(401).send({ success: false, message: "Authentication failed." }); }
});
router.post("/auth/logout", (_, res) => { res.clearCookie("token"); res.send({ success: true }); });

router.post("/users", async (req, res) => {
  const { name, email, image } = req.body;
  if (!email) return res.status(400).send({ message: "Email is required." });
  const users = db(req).collection("users");
  const existing = await users.findOne({ email });
  if (existing) {
    await users.updateOne({ email }, { $set: { ...(name ? { name } : {}), ...(image ? { image } : {}) } });
    return res.send(await users.findOne({ email }));
  }
  const user = { name: name || "Member", email, image: image || "", role: "member", status: "active", createdAt: new Date() };
  await users.insertOne(user);
  res.status(201).send(user);
});
router.get("/me", auth, async (req, res) => res.send(await currentUser(req)));

router.get("/classes", async (req, res) => {
  const { page = 1, limit = 6, search = "", category = "", all = "false" } = req.query;
  const query = all === "true" ? {} : { status: "approved" };
  if (search) query.title = { $regex: search, $options: "i" };
  if (category) query.category = { $in: category.split(",") };
  const classes = db(req).collection("classes");
  const total = await classes.countDocuments(query);
  const result = await classes.find(query).sort({ createdAt: -1 }).skip((Number(page) - 1) * Number(limit)).limit(Number(limit)).toArray();
  res.send({ total, classes: result });
});
router.get("/classes/featured", async (req, res) => res.send(await db(req).collection("classes").find({ status: "approved" }).sort({ totalBookings: -1, createdAt: -1 }).limit(6).toArray()));
router.get("/classes/:id", async (req, res) => {
  const id = oid(req.params.id); if (!id) return res.status(400).send({ message: "Invalid class." });
  const item = await db(req).collection("classes").findOne({ _id: id });
  if (!item) return res.status(404).send({ message: "Class not found." });
  res.send(item);
});
router.post("/classes", auth, async (req, res) => {
  const user = await requireRole(req, res, ["trainer"]); if (!user) return;
  const data = req.body;
  const item = { title: data.title, trainer: user.name, trainerName: user.name, trainerEmail: user.email, category: data.category, difficulty: data.difficulty || "All levels", description: data.description, image: data.image || "", duration: data.duration, schedule: data.schedule || "To be arranged", price: Number(data.price), availableSeats: Number(data.availableSeats || 20), totalBookings: 0, status: "pending", createdAt: new Date() };
  res.send(await db(req).collection("classes").insertOne(item));
});
router.get("/trainer/classes", auth, async (req, res) => { const user = await requireRole(req, res, ["trainer"]); if (user) res.send(await db(req).collection("classes").find({ trainerEmail: user.email }).sort({ createdAt: -1 }).toArray()); });
router.put("/classes/:id", auth, async (req, res) => {
  const user = await requireRole(req, res, ["trainer"]); const id = oid(req.params.id); if (!user || !id) return;
  const result = await db(req).collection("classes").updateOne({ _id: id, trainerEmail: user.email }, { $set: { ...req.body, price: Number(req.body.price), availableSeats: Number(req.body.availableSeats), status: "pending", updatedAt: new Date() } });
  res.send(result);
});
router.delete("/classes/:id", auth, async (req, res) => { const user = await requireRole(req, res, ["trainer"]); const id = oid(req.params.id); if (user && id) res.send(await db(req).collection("classes").deleteOne({ _id: id, trainerEmail: user.email })); });

router.post("/favorites", auth, async (req, res) => { const user = await requireRole(req, res, ["member", "trainer", "admin"]); if (!user) return; const classId = req.body.classId; const exists = await db(req).collection("favorites").findOne({ email: user.email, classId }); if (exists) return res.status(409).send({ message: "Already saved." }); await db(req).collection("favorites").insertOne({ email: user.email, classId, createdAt: new Date() }); res.send({ success: true }); });
router.get("/favorites", auth, async (req, res) => { const refs = await db(req).collection("favorites").find({ email: req.user.email }).toArray(); const ids = refs.map((x) => oid(x.classId)).filter(Boolean); res.send(await db(req).collection("classes").find({ _id: { $in: ids } }).toArray()); });
router.delete("/favorites/:id", auth, async (req, res) => res.send(await db(req).collection("favorites").deleteOne({ email: req.user.email, classId: req.params.id })));

router.post("/bookings", auth, async (req, res) => { const user = await requireRole(req, res, ["member", "trainer", "admin"]); const id = oid(req.body.classId); if (!user || !id) return; const bookings = db(req).collection("bookings"); if (await bookings.findOne({ email: user.email, classId: req.body.classId })) return res.status(409).send({ message: "You have already booked this class." }); const item = await db(req).collection("classes").findOne({ _id: id, status: "approved" }); if (!item || item.availableSeats < 1) return res.status(400).send({ message: "This class is unavailable." }); await bookings.insertOne({ email: user.email, classId: req.body.classId, status: "Booked", bookedAt: new Date() }); await db(req).collection("classes").updateOne({ _id: id }, { $inc: { availableSeats: -1, totalBookings: 1 } }); res.send({ success: true }); });
router.get("/bookings", auth, async (req, res) => { const rows = await db(req).collection("bookings").find({ email: req.user.email }).toArray(); const classes = db(req).collection("classes"); res.send(await Promise.all(rows.map(async (row) => ({ ...row, class: await classes.findOne({ _id: oid(row.classId) }) })))); });
router.delete("/bookings/:id", auth, async (req, res) => { const id = oid(req.params.id); if (!id) return res.status(400).send({ message: "Invalid booking." }); const booking = await db(req).collection("bookings").findOne({ _id: id, email: req.user.email }); if (!booking) return res.status(404).send({ message: "Booking not found." }); await db(req).collection("bookings").deleteOne({ _id: id }); await db(req).collection("classes").updateOne({ _id: oid(booking.classId) }, { $inc: { availableSeats: 1, totalBookings: -1 } }); res.send({ success: true }); });

router.get("/forum", async (req, res) => { const { page = 1, limit = 6 } = req.query; const forum = db(req).collection("forum"); res.send({ total: await forum.countDocuments(), posts: await forum.find().sort({ createdAt: -1 }).skip((Number(page)-1)*Number(limit)).limit(Number(limit)).toArray() }); });
router.get("/forum/latest", async (req, res) => res.send(await db(req).collection("forum").find().sort({ createdAt: -1 }).limit(4).toArray()));
router.post("/forum", auth, async (req, res) => { const user = await requireRole(req, res, ["trainer", "admin"]); if (!user) return; res.send(await db(req).collection("forum").insertOne({ ...req.body, author: user.name, authorEmail: user.email, likes: 0, dislikes: 0, createdAt: new Date() })); });
router.delete("/forum/:id", auth, async (req, res) => { const user = await requireRole(req, res, ["trainer", "admin"]); const id = oid(req.params.id); if (!user || !id) return; const query = user.role === "admin" ? { _id: id } : { _id: id, authorEmail: user.email }; res.send(await db(req).collection("forum").deleteOne(query)); });

router.get("/users", auth, async (req, res) => { if (await requireRole(req, res, ["admin"])) res.send(await db(req).collection("users").find().sort({ createdAt: -1 }).toArray()); });
router.patch("/users/:id/role", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; if (!["member", "trainer", "admin"].includes(req.body.role)) return res.status(400).send({ message: "Invalid role." }); res.send(await db(req).collection("users").updateOne({ _id: oid(req.params.id) }, { $set: { role: req.body.role } })); });
router.patch("/users/:id/status", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; res.send(await db(req).collection("users").updateOne({ _id: oid(req.params.id) }, { $set: { status: req.body.status === "blocked" ? "blocked" : "active" } })); });
router.patch("/classes/:id/approve", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; res.send(await db(req).collection("classes").updateOne({ _id: oid(req.params.id) }, { $set: { status: "approved" } })); });
router.patch("/classes/:id/reject", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; res.send(await db(req).collection("classes").updateOne({ _id: oid(req.params.id) }, { $set: { status: "rejected" } })); });
router.delete("/admin/classes/:id", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; res.send(await db(req).collection("classes").deleteOne({ _id: oid(req.params.id) })); });

router.get("/dashboard/user-stats", auth, async (req, res) => res.send({ bookings: await db(req).collection("bookings").countDocuments({ email: req.user.email }), favorites: await db(req).collection("favorites").countDocuments({ email: req.user.email }) }));
router.get("/dashboard/trainer-stats", auth, async (req, res) => { const user = await requireRole(req, res, ["trainer"]); if (!user) return; const classes = await db(req).collection("classes").find({ trainerEmail: user.email }).toArray(); const ids = classes.map((c) => c._id.toString()); res.send({ classCount: classes.length, totalBookings: await db(req).collection("bookings").countDocuments({ classId: { $in: ids } }) }); });
router.get("/dashboard/admin-stats", auth, async (req, res) => { if (!await requireRole(req, res, ["admin"])) return; res.send({ users: await db(req).collection("users").countDocuments(), trainers: await db(req).collection("users").countDocuments({ role: "trainer" }), classes: await db(req).collection("classes").countDocuments(), bookings: await db(req).collection("bookings").countDocuments() }); });
router.get("/profile", auth, async (req, res) => res.send(await currentUser(req)));
router.put("/profile", auth, async (req, res) => res.send(await db(req).collection("users").updateOne({ email: req.user.email }, { $set: req.body })));

module.exports = router;
