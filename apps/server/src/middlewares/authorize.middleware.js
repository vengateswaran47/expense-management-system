const ApiResponse = require("../common/responses/apiResponse");

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json(
                new ApiResponse(
                    false,
                    "You are not authorized to access this resource."
                )
            );
        }

        next();
    };
};

module.exports = authorize;