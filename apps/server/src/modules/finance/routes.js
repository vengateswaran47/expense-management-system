const express = require("express");

const { getManagerApproved } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/expenses",
    authenticate,
    authorize("Finance"),
    getManagerApproved
);

module.exports = router;