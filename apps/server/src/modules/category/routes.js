const express = require("express");

const {
    create,
    getAll,
    update,
    remove,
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

router.put(
    "/:categoryId",
    authenticate,
    authorize("Admin"),
    update
);

router.delete(
    "/:categoryId",
    authenticate,
    authorize("Admin"),
    remove
);
module.exports = router;