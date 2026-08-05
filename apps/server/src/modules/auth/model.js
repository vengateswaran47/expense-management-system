const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        profileImage: {
            type: String,
            default: null,
        },

        password: {
            type: String,
            required: true,
        },

        role: {
            type: String,
            enum: ["Employee", "Manager", "Finance", "Admin"],
            default: "Employee",
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 10);

    next();
});

const User = mongoose.model("User", userSchema);

module.exports = User;