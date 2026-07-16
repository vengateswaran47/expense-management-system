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

module.exports = {
    getAllUsers,
    getUserById,
};