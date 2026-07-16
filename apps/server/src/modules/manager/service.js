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

module.exports = {
    getSubmittedExpenses,
};