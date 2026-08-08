const User = require("../auth/model");
const bcrypt = require("bcrypt");
const AppError = require("../../common/errors/AppError");
const Expense = require("../expense/model");
const Category = require("../category/model");
const getAllUsers = async () => {
    const users = await User.find()
        .select("-password")
        .sort({ createdAt: -1 });

    return users;
};



const getUserById = async (userId) => {
    const user = await User.findById(userId).select("-password");

    if (!user) {
        throw new AppError("User not found", 404);
    }

    return user;
};

const updateUserRole = async (userId, role) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    user.role = role;

    await user.save();

    return user;
};
const updateUserStatus = async (userId, isActive) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    user.isActive = isActive;

    await user.save();

    return user;
};

const getDashboardStats = async () => {
    const [
        totalUsers,
        totalCategories,
        totalExpenses,
        draftExpenses,
        submittedExpenses,
        approvedExpenses,
        rejectedExpenses,
        reimbursedExpenses,
    ] = await Promise.all([
        User.countDocuments({ isActive: true }),
        Category.countDocuments({ isActive: true }),
        Expense.countDocuments(),
        Expense.countDocuments({ status: "Draft" }),
        Expense.countDocuments({ status: "Submitted" }),
        Expense.countDocuments({ status: "Finance Approved" }),
        Expense.countDocuments({
            status: {
                $in: ["Manager Rejected", "Finance Rejected"],
            },
        }),
        Expense.countDocuments({ status: "Reimbursed" }),
    ]);

    return {
        totalUsers,
        totalCategories,
        totalExpenses,
        draftExpenses,
        submittedExpenses,
        approvedExpenses,
        rejectedExpenses,
        reimbursedExpenses,
    };
};
const getAllExpenses = async (
    search = "",
    status = "",
    employeeId = ""
) => {

    const query = {};

    if (search.trim()) {

        query.$or = [

            {
                title: {
                    $regex: search.trim(),
                    $options: "i",
                },
            },

            {
                description: {
                    $regex: search.trim(),
                    $options: "i",
                },
            },

        ];

    }

    if (status.trim()) {

        query.status = status.trim();

    }

    if (employeeId.trim()) {

        query.employee = employeeId.trim();

    }

    const expenses = await Expense.find(query)
        .populate("employee", "fullName email")
        .populate("category", "name")
        .sort({ createdAt: -1 });

    return expenses;

};
const getExpenseById = async (expenseId) => {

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
const createUser = async (userData) => {

    const existingUser = await User.findOne({

        email: userData.email,

    });

    if (existingUser) {

        throw new Error("Email already exists.");

    }

    const user = await User.create({

        fullName: userData.fullName,

        email: userData.email,

        password: userData.password,

        role: userData.role,

        isActive: true,

    });

    return {

        _id: user._id,

        fullName: user.fullName,

        email: user.email,

        role: user.role,

        isActive: user.isActive,

        createdAt: user.createdAt,

    };

};
const resetUserPassword = async (

    userId,

    password

) => {

    const user = await User.findById(

        userId

    );

    if (!user) {

        throw new Error(

            "User not found."

        );

    }

    // user.password = await bcrypt.hash(

    //     password,

    //     10

    // );
    user.password = password;


    await user.save();

    return user;

};

module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    updateUserStatus,
    getDashboardStats,
    getAllExpenses,
    createUser,
    resetUserPassword,
    getExpenseById
};