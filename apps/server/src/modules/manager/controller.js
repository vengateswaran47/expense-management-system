const ApiResponse = require("../../common/responses/apiResponse");
const { getSubmittedExpenses } = require("./service");

const getSubmitted = async (req, res, next) => {
    try {
        const expenses = await getSubmittedExpenses();

        res.status(200).json(
            new ApiResponse(
                true,
                "Submitted expenses fetched successfully",
                expenses
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getSubmitted,
};