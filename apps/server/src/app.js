const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");
const ApiResponse = require("./common/responses/apiResponse");
const authRoutes = require("./modules/auth");
const expenseRoutes = require("./modules/expense");
const categoryRoutes = require("./modules/category");
const adminRoutes = require("./modules/admin");
const managerRoutes = require("./modules/manager");
const financeRoutes = require("./modules/finance");


const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.get("/api/v1/health", (req, res) => {
   res
    .status(200)
    .json(new ApiResponse(true, "Expense Management API is running"));
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/expenses", expenseRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/manager", managerRoutes);
app.use("/api/v1/finance", financeRoutes);
app.use(
    "/uploads",
    express.static(path.join(__dirname, "../uploads"))
);

app.use(notFound);
app.use(errorHandler);

module.exports = app;