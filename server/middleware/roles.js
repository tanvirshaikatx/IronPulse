const adminRole = async (req, res, next) => {

    const db = req.app.locals.db;

    const user = await db
        .collection("users")
        .findOne({
            email: req.user.email,
        });

    if (!user || user.role !== "admin")
        return res.status(403).send({
            message: "Forbidden",
        });

    next();

};

const trainerRole = async (req, res, next) => {

    const db = req.app.locals.db;

    const user = await db
        .collection("users")
        .findOne({
            email: req.user.email,
        });

    if (!user || user.role !== "trainer")
        return res.status(403).send({
            message: "Forbidden",
        });

    next();

};

module.exports = {

    adminRole,

    trainerRole,

};