const Expense = require("./model");
const AppError = require("../../common/errors/AppError");
const Category = require("../category/model");

const createExpense = async (req) => {

    const expenseData = {
    ...req.body,
    employee: req.user.userId,
    receipt: req.file ? req.file.path : null,
}; 

    const category = await Category.findOne({
    _id: expenseData.category,
    isActive: true,
});

if (!category) {
    throw new AppError("Invalid category", 400);
}
    const expense = await Expense.create(expenseData);

    return expense;
};

const updateExpense = async (expenseId, employeeId, updateData) => {

    if (updateData.category) {
    const category = await Category.findOne({
        _id: updateData.category,
        isActive: true,
    });

    if (!category) {
        throw new AppError("Invalid category", 400);
    }
   }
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

const getMyExpenses = async (employeeId, search) => {

    const query = {
    employee: employeeId,
};

if (search) {
    query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
    ];
}

    const expenses = await Expense.find(query
    ).sort({ createdAt: -1 }).populate("category", "name");

    return expenses;
};

const getExpenseById = async (expenseId, employeeId) => {
    const expense = await Expense.findById(expenseId).populate("category", "name");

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

const submitExpense = async (expenseId, employeeId) => {
    const expense = await Expense.findById(expenseId);

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    if (expense.employee.toString() !== employeeId) {
        throw new AppError(
            "You are not allowed to submit this expense",
            403
        );
    }

    if (expense.status !== "Draft") {
        throw new AppError(
            "Only draft expenses can be submitted",
            400
        );
    }

    expense.status = "Submitted";

    await expense.save();

    return expense;
};
module.exports = {
    createExpense,
    updateExpense,
    deleteExpense,
    getMyExpenses,
    getExpenseById,
    submitExpense,
};