const ApiResponse = require("../../common/responses/apiResponse");
const {
    getAllUsers,
    getUserById,
    updateUserRole,
    updateUserStatus,
    getDashboardStats,
    getAllExpenses,
    createUser,
    resetUserPassword,
    getExpenseById
    
} = require("./service");

const {
    updateUserRoleSchema,
    updateUserStatusSchema,
    createUserSchema,
    resetPasswordSchema,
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

const updateStatus = async (req, res, next) => {
    try {
        const { error } = updateUserStatusSchema.validate(req.body);

        if (error) {
            return res.status(400).json(
                new ApiResponse(false, error.details[0].message)
            );
        }

        const user = await updateUserStatus(
            req.params.userId,
            req.body.isActive
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "User status updated successfully",
                user
            )
        );
    } catch (error) {
        next(error);
    }
};

const dashboard = async (req, res, next) => {
    try {
        const stats = await getDashboardStats();

        res.status(200).json(
            new ApiResponse(
                true,
                "Dashboard statistics fetched successfully",
                stats
            )
        );
    } catch (error) {
        next(error);
    }
};
const getAllExpensesHandler = async (req, res, next) => {

    try {

        const expenses = await getAllExpenses(
            req.query.search || "",
            req.query.status || "",
            req.query.employeeId || ""
        );
        res.status(200).json(

            new ApiResponse(

                true,

                "Expenses fetched successfully",

                expenses

            )

        );

    } catch (error) {

        next(error);

    }

};
const getExpenseByIdHandler = async (req, res, next) => {

    try {

        const expense = await getExpenseById(
            req.params.expenseId
        );

        res.status(200).json(

            new ApiResponse(
                true,
                "Expense fetched successfully",
                expense
            )

        );

    } catch (error) {

        next(error);

    }

};
const create = async (req, res, next) => {

    try {

        const { error } = createUserSchema.validate(req.body);

        if (error) {

            return res.status(400).json(

                new ApiResponse(

                    false,

                    error.details[0].message

                )

            );

        }

        const user = await createUser(req.body);

        res.status(201).json(

            new ApiResponse(

                true,

                "User created successfully",

                user

            )

        );

    } catch (error) {

        next(error);

    }

};
const resetPassword = async (

    req,

    res,

    next

) => {

    try {

        const { error } =

            resetPasswordSchema.validate(

                req.body

            );

        if (error) {

            return res.status(400).json(

                new ApiResponse(

                    false,

                    error.details[0].message

                )

            );

        }

        await resetUserPassword(

            req.params.userId,

            req.body.password

        );

        res.status(200).json(

            new ApiResponse(

                true,

                "Password reset successfully",

                null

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

    updateStatus,

    dashboard,

    getAllExpensesHandler,
    getExpenseByIdHandler,

    create,

    resetPassword,

};