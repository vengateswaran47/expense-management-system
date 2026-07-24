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

const getMyExpenses = async (employeeId, filters) => {

   const {
    search,
    status,
    category,
    startDate,
    endDate,
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    order = "desc",
} = filters;

const pageNumber = Number(page);
const limitNumber = Number(limit);
const allowedSortFields = [
    "createdAt",
    "expenseDate",
    "amount",
];

if (!allowedSortFields.includes(sortBy)) {
    throw new AppError(
        "Invalid sort field. Allowed values: createdAt, expenseDate, amount",
        400
    );
}

if (!["asc", "desc"].includes(order)) {
    throw new AppError(
        "Order must be either 'asc' or 'desc'",
        400
    );
}

if (pageNumber < 1) {
    throw new AppError(
        "Page must be greater than 0",
        400
    );
}

if (limitNumber < 1 || limitNumber > 100) {
    throw new AppError(
        "Limit must be between 1 and 100",
        400
    );
}

const skip = (pageNumber - 1) * limitNumber;

const sortOptions = {
    [sortBy]: order === "asc" ? 1 : -1,
};

const query = {
    employee: employeeId,
};

if (search) {
    query.$or = [
        {
            title: {
                $regex: search,
                $options: "i",
            },
        },
        {
            description: {
                $regex: search,
                $options: "i",
            },
        },
    ];
}

if (status) {
    query.status = status;
}

if (category) {
    query.category = category;
}

if (startDate || endDate) {
    query.expenseDate = {};

    if (startDate) {
        query.expenseDate.$gte = new Date(startDate);
    }

    if (endDate) {
        query.expenseDate.$lte = new Date(endDate);
    }
}

const expenses = await Expense.find(query)
    .populate("category", "name")
    .sort(sortOptions)
    .skip(skip)
    .limit(limitNumber);

    const totalRecords = await Expense.countDocuments(query);

return {
    expenses,
    pagination: {
        totalRecords,
        totalPages: Math.ceil(totalRecords / limitNumber),
        currentPage: pageNumber,
        limit: limitNumber,
        hasNextPage: pageNumber < Math.ceil(totalRecords / limitNumber),
        hasPreviousPage: pageNumber > 1,
    },
};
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
const getDashboardSummary = async (employeeId) => {
    const expenses = await Expense.find({
        employee: employeeId,
    });

    const summary = {
        totalExpenses: expenses.length,
        totalAmount: 0,
        draft: 0,
        submitted: 0,
        managerApproved: 0,
        financeApproved: 0,
        rejected: 0,
        reimbursed: 0,
    };

    expenses.forEach((expense) => {
        summary.totalAmount += expense.amount;

        switch (expense.status) {
            case "Draft":
                summary.draft++;
                break;

            case "Submitted":
                summary.submitted++;
                break;

            case "Manager Approved":
                summary.managerApproved++;
                break;

            case "Finance Approved":
                summary.financeApproved++;
                break;

            case "Rejected":
                summary.rejected++;
                break;

            case "Reimbursed":
                summary.reimbursed++;
                break;
        }
    });

    return summary;
};
module.exports = {
    createExpense,
    updateExpense,
    deleteExpense,
    getMyExpenses,
    getExpenseById,
    submitExpense,
    getDashboardSummary,
};