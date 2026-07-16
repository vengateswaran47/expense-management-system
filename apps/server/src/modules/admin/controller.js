const ApiResponse = require("../../common/responses/apiResponse");
const {
    getAllUsers,
    getUserById,
    updateUserRole,
} = require("./service");

const {
    updateUserRoleSchema,
} = require("./validation");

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

const updateRole = async (req, res, next) => {
    try {
        const { error } = updateUserRoleSchema.validate(req.body);

        if (error) {
            return res.status(400).json(
                new ApiResponse(false, error.details[0].message)
            );
        }

        const user = await updateUserRole(
            req.params.userId,
            req.body.role
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "User role updated successfully",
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
    updateRole,
};