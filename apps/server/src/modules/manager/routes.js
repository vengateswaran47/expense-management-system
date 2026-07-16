const express = require("express");

const { getSubmitted } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/expenses",
    authenticate,
    authorize("Manager"),
    getSubmitted
);

module.exports = router;