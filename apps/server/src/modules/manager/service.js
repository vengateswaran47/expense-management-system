const Expense = require("../expense/model");

const getSubmittedExpenses = async () => {
    const expenses = await Expense.find({
        status: "Submitted",
    })
        .populate("employee", "name email")
        .populate("category", "name")
        .sort({ createdAt: -1 });

    return expenses;
};

const AppError = require("../../common/errors/AppError");

const approveExpense = async (expenseId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.status !== "Submitted") {
        throw new AppError(
            "Only submitted expenses can be approved",
            400
        );
    }

    expense.status = "Manager Approved";

    await expense.save();

    return expense;
};
const rejectExpense = async (expenseId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.status !== "Submitted") {
        throw new AppError(
            "Only submitted expenses can be rejected",
            400
        );
    }

    expense.status = "Manager Rejected";

    await expense.save();

    return expense;
};
const getDashboardStats = async () => {
    const [
        submittedExpenses,
        approvedExpenses,
        rejectedExpenses,
    ] = await Promise.all([
        Expense.countDocuments({ status: "Submitted" }),
        Expense.countDocuments({ status: "Manager Approved" }),
        Expense.countDocuments({ status: "Manager Rejected" }),
    ]);

    return {
        submittedExpenses,
        approvedExpenses,
        rejectedExpenses,
    };
};
const getExpenseForReview = async (expenseId) => {

    const expense = await Expense.findById(expenseId)
        .populate("employee", "fullName email")
        .populate("category", "name");

    if (!expense) {

        throw new AppError(
            "Expense not found",
            404
        );

    }

    return expense;

};
module.exports = {
    getSubmittedExpenses,
    approveExpense,
    rejectExpense,
    getDashboardStats,
    getExpenseForReview,
};