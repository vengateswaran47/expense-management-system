const Joi = require("joi");

const createCategorySchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),

    description: Joi.string().allow("").optional(),
});

module.exports = {
    createCategorySchema,
};