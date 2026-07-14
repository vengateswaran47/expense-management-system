const ApiResponse = require("../../common/responses/apiResponse");
const { createExpense } = require("./service");
const { createExpenseSchema } = require("./validation");

const create = async (req, res, next) => {
    try {
        const { error } = createExpenseSchema.validate(req.body);

        if (error) {
            return res
                .status(400)
                .json(new ApiResponse(false, error.details[0].message));
        }

        const expense = await createExpense({
            ...req.body,
            employee: req.user.userId,
        });

        res.status(201).json(
            new ApiResponse(
                true,
                "Expense created successfully",
                expense
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
};