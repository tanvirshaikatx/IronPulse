module.exports = (db) => ({
  users: db.collection("users"),
  classes: db.collection("classes"),
  bookings: db.collection("bookings"),
  favorites: db.collection("favorites"),
  posts: db.collection("posts"),
  comments: db.collection("comments"),
  payments: db.collection("payments"),
  notifications: db.collection("notifications"),
  trainerApplications: db.collection("trainerApplications"),
});