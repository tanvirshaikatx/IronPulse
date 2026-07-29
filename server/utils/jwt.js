const jwt = require("jsonwebtoken");

const createToken = (user) => {

    return jwt.sign(

        {
            email: user.email,
            uid: user.uid,
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "7d",
        }

    );

};

module.exports = createToken;