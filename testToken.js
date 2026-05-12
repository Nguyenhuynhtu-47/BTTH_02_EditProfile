require("dotenv").config();

const jwt = require("jsonwebtoken");

const token = jwt.sign(
    {
        id: 1,
        role: "USER"
    },
    process.env.JWT_SECRET,
    {
        expiresIn:
            process.env.JWT_EXPIRES_IN
    }
);

console.log(token);