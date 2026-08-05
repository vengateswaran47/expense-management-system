const express = require("express");

const {
    getSubmitted,
    approve,
    reject,
    dashboard,
    getExpense,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/dashboard",
    authenticate,
    authorize("Manager"),
    dashboard
);
router.get(
    "/expenses",
    authenticate,
    authorize("Manager"),
    getSubmitted
);
router.patch(
    "/expenses/:expenseId/approve",
    authenticate,
    authorize("Manager"),
    approve
);
router.patch(
    "/expenses/:expenseId/reject",
    authenticate,
    authorize("Manager"),
    reject
);
router.get(
    "/expenses/:expenseId",
    authenticate,
    getExpense
);
module.exports = router;