const ApiResponse = require("../../common/responses/apiResponse");
const {
    createCategory,
    getAllCategories,
} = require("./service");
const { createCategorySchema } = require("./validation");

const create = async (req, res, next) => {
    try {
        const { error } = createCategorySchema.validate(req.body);

        if (error) {
            return res.status(400).json(
                new ApiResponse(false, error.details[0].message)
            );
        }

        const category = await createCategory(req.body);

        res.status(201).json(
            new ApiResponse(
                true,
                "Category created successfully",
                category
            )
        );
    } catch (error) {
        next(error);
    }
};

const getAll = async (req, res, next) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json(
            new ApiResponse(
                true,
                "Categories fetched successfully",
                categories
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    getAll,
};