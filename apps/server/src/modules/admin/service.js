const User = require("../auth/model");
const AppError = require("../../common/errors/AppError");
const getAllUsers = async () => {
    const users = await User.find()
        .select("-password")
        .sort({ createdAt: -1 });

    return users;
};



const getUserById = async (userId) => {
    const user = await User.findById(userId).select("-password");

    if (!user) {
        throw new AppError("User not found", 404);
    }

    return user;
};

const updateUserRole = async (userId, role) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    user.role = role;

    await user.save();

    return user;
};
const updateUserStatus = async (userId, isActive) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    user.isActive = isActive;

    await user.save();

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    updateUserStatus,
};