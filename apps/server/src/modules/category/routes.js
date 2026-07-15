const express = require("express");

const {
    create,
    getAll,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const router = express.Router();

router.post(
    "/",
    authenticate,
    authorize("Admin"),
    create
);

router.get(
    "/",
    authenticate,
    getAll
);

module.exports = router;