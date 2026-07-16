const ApiResponse = require("../../common/responses/apiResponse");
const { getAllUsers } = require("./service");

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

module.exports = {
    getAll,
};