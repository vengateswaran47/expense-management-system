const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
        },

        amount: {
            type: Number,
            required: true,
            min: 0,
        },

        category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
        },

        expenseDate: {
            type: Date,
            required: true,
        },

        receipt: {
            type: String,
            default: null,
        },

        status: {
            type: String,
            enum: [
                "Draft",
                "Submitted",
                "Manager Approved",
                "Manager Rejected",
                "Finance Approved",
                "Finance Rejected",
                "Reimbursed",
            ],
            default: "Draft",
        },

        employee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        managerComment: {
            type: String,
            default: "",
        },

        financeComment: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;