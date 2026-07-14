const Expense = require("./model");
const AppError = require("../../common/errors/AppError");

const createExpense = async (expenseData) => {
    const expense = await Expense.create(expenseData);

    return expense;
};

const updateExpense = async (expenseId, employeeId, updateData) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.employee.toString() !== employeeId) {
        throw new AppError(
            "You are not allowed to update this expense",
            403
        );
    }

    Object.assign(expense, updateData);

    await expense.save();

    return expense;
};

const deleteExpense = async (expenseId, employeeId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.employee.toString() !== employeeId) {
        throw new AppError(
            "You are not allowed to delete this expense",
            403
        );
    }

    await expense.deleteOne();
};

const getMyExpenses = async (employeeId) => {
    const expenses = await Expense.find({
        employee: employeeId,
    }).sort({ createdAt: -1 });

    return expenses;
};

const getExpenseById = async (expenseId, employeeId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.employee.toString() !== employeeId) {
        throw new AppError(
            "You are not allowed to view this expense",
            403
        );
    }

    return expense;
};
module.exports = {
    createExpense,
    updateExpense,
    deleteExpense,
    getMyExpenses,
    getExpenseById,
};