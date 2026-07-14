const express = require("express");

const { create, update } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authenticate, create);
router.put("/:expenseId", authenticate, update);

module.exports = router;