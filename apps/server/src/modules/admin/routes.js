const express = require("express");

const { getAll } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/users",
    authenticate,
    authorize("Admin"),
    getAll
);

module.exports = router;