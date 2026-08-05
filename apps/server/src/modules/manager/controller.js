const ApiResponse = require("../../common/responses/apiResponse");
const {
    getSubmittedExpenses,
    approveExpense,
    rejectExpense,
    getDashboardStats,
    getExpenseForReview
} = require("./service");

const getSubmitted = async (req, res, next) => {
    try {
        const expenses = await getSubmittedExpenses();

        res.status(200).json(
            new ApiResponse(
                true,
                "Submitted expenses fetched successfully",
                expenses
            )
        );
    } catch (error) {
        next(error);
    }
};

const approve = async (req, res, next) => {
    try {
        const expense = await approveExpense(req.params.expenseId);

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense approved successfully",
                expense
            )
        );
    } catch (error) {
        next(error);
    }
};
const reject = async (req, res, next) => {
    try {
        const expense = await rejectExpense(req.params.expenseId);

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense rejected successfully",
                expense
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
                "Manager dashboard fetched successfully",
                stats
            )
        );
    } catch (error) {
        next(error);
    }
};
const getExpense = async (req, res, next) => {

    try {

        const expense =
            await getExpenseForReview(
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
module.exports = {
    getSubmitted,
    approve,
    reject,
    dashboard,
    getExpense,
};