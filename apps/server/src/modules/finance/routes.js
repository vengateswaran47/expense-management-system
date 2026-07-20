const express = require("express");

const {
    getManagerApproved,
    approve,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/expenses",
    authenticate,
    authorize("Finance"),
    getManagerApproved
);
router.patch(
    "/expenses/:expenseId/approve",
    authenticate,
    authorize("Finance"),
    approve
);

module.exports = router;