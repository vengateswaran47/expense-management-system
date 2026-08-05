const Expense = require("../expense/model");
const AppError = require("../../common/errors/AppError");
const getManagerApprovedExpenses = async () => {
    const expenses = await Expense.find({
        status: "Manager Approved",
    })
        .populate("employee", "name email")
        .populate("category", "name")
        .sort({ createdAt: -1 });

    return expenses;
};



const approveExpense = async (expenseId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.status !== "Manager Approved") {
        throw new AppError(
            "Only manager approved expenses can be approved",
            400
        );
    }

    expense.status = "Finance Approved";

    await expense.save();

    return expense;
};

const rejectExpense = async (expenseId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.status !== "Manager Approved") {
        throw new AppError(
            "Only manager approved expenses can be rejected",
            400
        );
    }

    expense.status = "Finance Rejected";

    await expense.save();

    return expense;
};
const reimburseExpense = async (expenseId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.status !== "Finance Approved") {
        throw new AppError(
            "Only finance approved expenses can be reimbursed",
            400
        );
    }

    expense.status = "Reimbursed";

    await expense.save();

    return expense;
};
const getDashboardStats = async () => {
    const [
        managerApprovedExpenses,
        financeApprovedExpenses,
        financeRejectedExpenses,
        reimbursedExpenses,
    ] = await Promise.all([
        Expense.countDocuments({ status: "Manager Approved" }),
        Expense.countDocuments({ status: "Finance Approved" }),
        Expense.countDocuments({ status: "Finance Rejected" }),
        Expense.countDocuments({ status: "Reimbursed" }),
    ]);

    return {
        managerApprovedExpenses,
        financeApprovedExpenses,
        financeRejectedExpenses,
        reimbursedExpenses,
    };
}; 
const getExpenseForFinance = async (expenseId) => {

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
    getManagerApprovedExpenses,
    getExpenseForFinance,
    approveExpense,
    rejectExpense,
    reimburseExpense,
    getDashboardStats,
};