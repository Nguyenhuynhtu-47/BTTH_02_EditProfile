require("dotenv").config();

const sequelize = require("./src/config/db");

const User = require("./src/models/user");

const createUser = async () => {

    try {

        await sequelize.sync();

        await User.create({
            fullName: "Nguyen Van A",
            email: "vana@gmail.com",
            phone: "0123456789",
            address: "Ho Chi Minh",
            avatar: "avatar.png",
            password: "123456",
            role: "USER",
            status: "ACTIVE"
        });

        console.log("User created");

    } catch (error) {

        console.log(error);

    } finally {

        process.exit();
    }
};

createUser();