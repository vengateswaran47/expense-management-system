const bcrypt = require("bcrypt");
const User = require("./model");
const jwt = require("jsonwebtoken");
const AppError = require("../../common/errors/AppError");

const registerUser = async (userData) => {
    const user = await User.create(userData);
    return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
};
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user.isActive) {
    throw new AppError("Your account has been deactivated", 403);
}

    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        throw new AppError("Invalid email or password", 401);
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
    isActive: user.isActive,
},
};
};

module.exports = {
    registerUser,
    loginUser,
};