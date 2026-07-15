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

module.exports = {
    createCategory,
};