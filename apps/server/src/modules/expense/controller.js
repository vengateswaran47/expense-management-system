const ApiResponse = require("../../common/responses/apiResponse");
const {
    createExpense,
    updateExpense,
    deleteExpense,
    getMyExpenses,
    getExpenseById,
    submitExpense,
    getDashboardSummary,
} = require("./service");

const {
    createExpenseSchema,
    updateExpenseSchema,
} = require("./validation");

const create = async (req, res, next) => {
    try {
        const { error } = createExpenseSchema.validate(req.body);

        if (error) {
            return res
                .status(400)
                .json(new ApiResponse(false, error.details[0].message));
        }

        const expense = await createExpense(req);

        res.status(201).json(
            new ApiResponse(
                true,
                "Expense created successfully",
                expense
            )
        );
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const { error } = updateExpenseSchema.validate(req.body);

        if (error) {
            return res.status(400).json(
                new ApiResponse(false, error.details[0].message)
            );
        }

        const expense = await updateExpense(
    req.params.expenseId,
    req.user.userId,
    {
        ...req.body,
        receipt: req.file
            ? req.file.path
            : undefined,
    }
);

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense updated successfully",
                expense
            )
        );
    } catch (error) {
        next(error);
    }
};
const remove = async (req, res, next) => {
    try {
        await deleteExpense(
            req.params.expenseId,
            req.user.userId
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense deleted successfully",
                null
            )
        );
    } catch (error) {
        next(error);
    }
};

const getMyExpensesHandler = async (req, res, next) => {
    try {
        const expenses = await getMyExpenses(req.user.userId,req.query);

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
            req.params.expenseId,
            req.user.userId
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

const submit = async (req, res, next) => {
    try {
        const expense = await submitExpense(
            req.params.expenseId,
            req.user.userId
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense submitted successfully",
                expense
            )
        );
    } catch (error) {
        next(error);
    }
};
const getDashboardSummaryHandler = async (req, res, next) => {
    try {
        const summary = await getDashboardSummary(
            req.user.userId
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "Dashboard summary fetched successfully",
                summary
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    update,
    remove,
    getMyExpensesHandler,
    getExpenseByIdHandler,
    submit,
    getDashboardSummaryHandler,
};