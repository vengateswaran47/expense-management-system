const express = require("express");

const {
    create,
    update,
    remove,
    getMyExpensesHandler,
    getExpenseByIdHandler,
    submit,
    getDashboardSummaryHandler,
} = require("./controller");

const authenticate = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

const router = express.Router();

router.post("/", authenticate, upload.single("receipt"),create);
router.get("/my-expenses", authenticate, getMyExpensesHandler);
router.get(
    "/dashboard-summary",
    authenticate,
    getDashboardSummaryHandler
);
router.patch("/:expenseId/submit", authenticate, submit);
router.get("/:expenseId", authenticate, getExpenseByIdHandler);
router.put(
    "/:expenseId",
    authenticate,
    upload.single("receipt"),
    update
);
router.delete("/:expenseId", authenticate, remove);


module.exports = router;