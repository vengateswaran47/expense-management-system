const User = require("../auth/model");

const getAllUsers = async () => {
    const users = await User.find()
        .select("-password")
        .sort({ createdAt: -1 });

    return users;
};

module.exports = {
    getAllUsers,
};