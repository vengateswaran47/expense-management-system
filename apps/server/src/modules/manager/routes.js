const express = require("express");

const {
    getSubmitted,
    approve,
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

module.exports = router;