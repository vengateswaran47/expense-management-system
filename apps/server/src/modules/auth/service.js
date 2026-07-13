const bcrypt = require("bcrypt");
const User = require("./model");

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

    return user;
};

module.exports = {
    registerUser,
    loginUser,
};