const express = require("express");

const {
    getAll,
    getById,
    updateRole,
    updateStatus,
    dashboard,
    getAllExpensesHandler,
    getExpenseByIdHandler,
    create,
    resetPassword,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/dashboard",
    authenticate,
    authorize("Admin"),
    dashboard
);
router.get(
    "/expenses",
    authenticate,
    authorize("Admin"),
    getAllExpensesHandler
);
router.get(
    "/expenses/:expenseId",
    authenticate,
    authorize("Admin"),
    getExpenseByIdHandler
);
router.get(
    "/users",
    authenticate,
    authorize("Admin"),
    getAll
);
router.post(
    "/users",
    authenticate,
    authorize("Admin"),
    create
);

router.get(
    "/users/:userId",
    authenticate,
    authorize("Admin"),
    getById
);

router.patch(
    "/users/:userId/role",
    authenticate,
    authorize("Admin"),
    updateRole
);

router.patch(
    "/users/:userId/status",
    authenticate,
    authorize("Admin"),
    updateStatus
);
router.patch(
    "/users/:userId/reset-password",
    authenticate,
    authorize("Admin"),
    resetPassword
);
module.exports = router;