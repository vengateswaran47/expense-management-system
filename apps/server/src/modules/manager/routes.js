const express = require("express");

const {
    getSubmitted,
    approve,
    reject,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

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
module.exports = router;