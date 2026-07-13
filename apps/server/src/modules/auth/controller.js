const { registerUser, loginUser } = require("./service");
const ApiResponse = require("../../common/responses/apiResponse");

const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json(
            new ApiResponse(true, "User registered successfully", user)
        );
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await loginUser(email, password);

        res.status(200).json(
            new ApiResponse(true, "Login successful", user)
        );
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {
    try {
        res.status(200).json(
            new ApiResponse(true, "Profile fetched successfully", req.user)
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    getProfile,
};