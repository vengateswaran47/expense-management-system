const express = require("express");

const {
    getAll,
    getById,
    updateRole,
    updateStatus,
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

router.patch(
    "/users/:userId/role",
    authenticate,
    authorize("Admin"),
    updateRole
);

router.patch(
    "/users/:userId/status",
    authenticate,
    authorize("Admin"),
    updateStatus
);
module.exports = router;