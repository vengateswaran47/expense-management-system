const express = require("express");

const { create } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.post(
    "/",
    authenticate,
    authorize("Admin"),
    create
);

module.exports = router;