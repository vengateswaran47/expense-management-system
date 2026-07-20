const Expense = require("../expense/model");

const getManagerApprovedExpenses = async () => {
    const expenses = await Expense.find({
        status: "Manager Approved",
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
module.exports = {
    getManagerApprovedExpenses,
    approveExpense,
};