const Category = require("./model");
const AppError = require("../../common/errors/AppError");

const createCategory = async (categoryData) => {
    const existingCategory = await Category.findOne({
        name: categoryData.name,
    });

    if (existingCategory) {
        throw new AppError("Category already exists", 400);
    }

    const category = await Category.create(categoryData);

    return category;
};

const getAllCategories = async (
    search = "",
    status = "active",
    page = 1,
    limit = 10
) => {

    const query = {};

    if (status === "active") {

        query.isActive = true;

    } else if (status === "inactive") {

        query.isActive = false;

    }

    if (search.trim()) {

        query.$or = [

            {
                name: {
                    $regex: search,
                    $options: "i",
                },
            },

            {
                description: {
                    $regex: search,
                    $options: "i",
                },
            },

        ];

    }

    const skip = (page - 1) * limit;

    const totalCategories = await Category.countDocuments(query);

    const categories = await Category.find(query)
        .sort({ name: 1 })
        .skip(skip)
        .limit(limit);

    return {
        categories,
        totalCategories,
    };

};

const updateCategory = async (categoryId, updateData) => {
    const category = await Category.findById(categoryId);

    if (!category) {
        throw new AppError("Category not found", 404);
    }

    if (updateData.name) {
        const existingCategory = await Category.findOne({
            name: updateData.name,
            _id: { $ne: categoryId },
        });

        if (existingCategory) {
            throw new AppError("Category already exists", 400);
        }

        category.name = updateData.name;
    }

    if (updateData.description !== undefined) {
        category.description = updateData.description;
    }

    await category.save();

    return category;
};

const deleteCategory = async (categoryId) => {
    const category = await Category.findById(categoryId);

    if (!category) {
        throw new AppError("Category not found", 404);
    }

    category.isActive = false;

    await category.save();
};
module.exports = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory,
};