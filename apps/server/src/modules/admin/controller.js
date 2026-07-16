const ApiResponse = require("../../common/responses/apiResponse");
const {
    getAllUsers,
    getUserById,
} = require("./service");

const getAll = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        res.status(200).json(
            new ApiResponse(
                true,
                "Users fetched successfully",
                users
            )
        );
    } catch (error) {
        next(error);
    }
};

const getById = async (req, res, next) => {
    try {
        const user = await getUserById(req.params.userId);

        res.status(200).json(
            new ApiResponse(
                true,
                "User fetched successfully",
                user
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAll,
    getById,
};