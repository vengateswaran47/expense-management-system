const ApiResponse = require("../../common/responses/apiResponse");
const {
    getManagerApprovedExpenses,
    approveExpense,
    rejectExpense,
    reimburseExpense,
    getDashboardStats,
    getExpenseForFinance,
} = require("./service");

const getManagerApproved = async (req, res, next) => {
    try {
        const expenses = await getManagerApprovedExpenses();

        res.status(200).json(
            new ApiResponse(
                true,
                "Manager approved expenses fetched successfully",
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
const reimburse = async (req, res, next) => {
    try {
        const expense = await reimburseExpense(req.params.expenseId);

        res.status(200).json(
            new ApiResponse(
                true,
                "Expense reimbursed successfully",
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
                "Finance dashboard fetched successfully",
                stats
            )
        );
    } catch (error) {
        next(error);
    }
};
const getExpense = async (req, res, next) => {

    try {

        const expense = await getExpenseForFinance(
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
    getManagerApproved,
    approve,
    reject,
    reimburse,
    dashboard,
    getExpense
};