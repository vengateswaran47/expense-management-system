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

    console.log("Email entered:", email);
    console.log("Password entered:", password);
    console.log("User found:", !!user);

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    console.log("Stored Hash:", user.password);

    const isPasswordMatched = await bcrypt.compare(
        password,
        user.password
    );

    console.log("Password Matched:", isPasswordMatched);

    if (!user.isActive) {
        throw new AppError("Your account has been deactivated", 403);
    }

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
const getProfile = async (userId) => {

    const user = await User.findById(userId)
        .select("-password");

    if (!user) {

        throw new AppError(
            "User not found",
            404
        );

    }

    return user;

};
const updateProfile = async (

    userId,

    profileData

) => {

    const user = await User.findById(userId);

    if (!user) {

        throw new AppError(

            "User not found",

            404

        );

    }

    user.fullName = profileData.fullName;

    await user.save();

    return {

        id: user._id,

        fullName: user.fullName,

        email: user.email,

        role: user.role,

        isActive: user.isActive,

        createdAt: user.createdAt,

    };

};
const changePassword = async (

    userId,

    passwordData

) => {

    const {

        currentPassword,

        newPassword,

        confirmPassword,

    } = passwordData;

    const user = await User.findById(userId);

    if (!user) {

        throw new AppError(

            "User not found",

            404

        );

    }

    const matched = await bcrypt.compare(

        currentPassword,

        user.password

    );

    if (!matched) {

        throw new AppError(

            "Current password is incorrect",

            400

        );

    }

    if (

        newPassword !==

        confirmPassword

    ) {

        throw new AppError(

            "Passwords do not match",

            400

        );

    }

    user.password = await bcrypt.hash(

        newPassword,

        10

    );

    await user.save();

};
const uploadProfileImage = async (
    userId,
    file
) => {

    const user = await User.findById(userId);

    if (!user) {

        throw new AppError(
            "User not found",
            404
        );

    }

    user.profileImage = file.path;

    await user.save();

    return user;

};
module.exports = {

    registerUser,

    loginUser,

    getProfile,

    updateProfile,

    changePassword,

    uploadProfileImage,

};