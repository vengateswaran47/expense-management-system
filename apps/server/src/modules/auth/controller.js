const { registerUser } = require("./service");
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

module.exports = {
    register,
};