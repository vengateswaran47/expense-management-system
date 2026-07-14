const express = require("express");

const { create, update, remove } = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authenticate, create);
router.put("/:expenseId", authenticate, update);
router.delete("/:expenseId", authenticate, remove);

module.exports = router;