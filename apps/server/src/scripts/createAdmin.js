require("dotenv").config();

const connectDB = require("../database/connection");
const User = require("../modules/auth/model");

const createAdmin = async () => {

    try {

        await connectDB();
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        const existingAdmin = await User.findOne({

            email: adminEmail,

        });

        if (existingAdmin) {

            console.log("✅ Admin already exists.");

            process.exit();

        }

        const admin = await User.create({

            fullName: "System Administrator",

            email: adminEmail,
            password: adminPassword,

            role: "Admin",

            isActive: true,

        });

        console.log("✅ Admin created successfully.");

        console.log(admin);

        process.exit();

    } catch (error) {

        console.error(error);

        process.exit(1);

    }

};

createAdmin();