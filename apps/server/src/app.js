const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");
const ApiResponse = require("./common/responses/apiResponse");
const authRoutes = require("./modules/auth");
const authenticate = require("./middlewares/auth.middleware");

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
app.get("/api/v1/profile", authenticate, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Protected route accessed successfully",
        data: req.user,
    });
});
app.use(notFound);
app.use(errorHandler);

module.exports = app;