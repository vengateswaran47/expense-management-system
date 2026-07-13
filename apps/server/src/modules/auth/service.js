const bcrypt = require("bcrypt");
const User = require("./model");
const jwt = require("jsonwebtoken");

const registerUser = async (userData) => {
    const user = await User.create(userData);
    return user;
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
    {
        userId: user._id,
        role: user.role,
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN,
    }
);

return {
    token,
    user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
    },
};
};

module.exports = {
    registerUser,
    loginUser,
};