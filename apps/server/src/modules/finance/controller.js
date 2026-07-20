const ApiResponse = require("../../common/responses/apiResponse");
const { getManagerApprovedExpenses } = require("./service");

const getManagerApproved = async (req, res, next) => {
    try {
        const expenses = await getManagerApprovedExpenses();

        res.status(200).json(
            new ApiResponse(
                true,
                "Manager approved expenses fetched successfully",
                expenses
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getManagerApproved,
};