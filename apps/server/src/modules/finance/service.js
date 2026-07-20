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

module.exports = {
    getManagerApprovedExpenses,
};