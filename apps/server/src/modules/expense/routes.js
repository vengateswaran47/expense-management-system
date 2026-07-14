const express = require("express");

const { create } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authenticate, create);

module.exports = router;