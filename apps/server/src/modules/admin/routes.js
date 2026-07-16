const express = require("express");

const {
    getAll,
    getById,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.get(
    "/users",
    authenticate,
    authorize("Admin"),
    getAll
);

router.get(
    "/users/:userId",
    authenticate,
    authorize("Admin"),
    getById
);
module.exports = router;