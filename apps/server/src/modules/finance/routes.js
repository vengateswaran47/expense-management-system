const express = require("express");

const {
    getManagerApproved,
    approve,
    reject,
    reimburse,
    dashboard,
    getExpense
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/dashboard",
    authenticate,
    authorize("Finance"),
    dashboard
);
router.get(
    "/expenses",
    authenticate,
    authorize("Finance"),
    getManagerApproved
);
router.get(
    "/expenses/:expenseId",
    authenticate,
    authorize("Finance"),
    getExpense
);
router.patch(
    "/expenses/:expenseId/approve",
    authenticate,
    authorize("Finance"),
    approve
);
router.patch(
    "/expenses/:expenseId/reject",
    authenticate,
    authorize("Finance"),
    reject
);
router.patch(
    "/expenses/:expenseId/reimburse",
    authenticate,
    authorize("Finance"),
    reimburse
);
module.exports = router;