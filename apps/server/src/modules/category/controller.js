const ApiResponse = require("../../common/responses/apiResponse");
const {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory,
} = require("./service");

const {
    createCategorySchema,
    updateCategorySchema,
} = require("./validation");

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
       const categories = await getAllCategories(
    req.query.search || "",
    req.query.status || "active"
);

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

const update = async (req, res, next) => {
    try {
        const { error } = updateCategorySchema.validate(req.body);

        if (error) {
            return res.status(400).json(
                new ApiResponse(false, error.details[0].message)
            );
        }

        const category = await updateCategory(
            req.params.categoryId,
            req.body
        );

        res.status(200).json(
            new ApiResponse(
                true,
                "Category updated successfully",
                category
            )
        );
    } catch (error) {
        next(error);
    }
};

const remove = async (req, res, next) => {
    try {
        await deleteCategory(req.params.categoryId);

        res.status(200).json(
            new ApiResponse(
                true,
                "Category deleted successfully",
                null
            )
        );
    } catch (error) {
        next(error);
    }
};
module.exports = {
    create,
    getAll,
    update,
    remove,
};