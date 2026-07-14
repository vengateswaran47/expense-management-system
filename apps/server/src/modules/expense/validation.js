const Joi = require("joi");

const createExpenseSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),

    description: Joi.string().allow("").optional(),

    amount: Joi.number().positive().required(),

    category: Joi.string().required(),

    expenseDate: Joi.date().required(),
});

const updateExpenseSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100),

    description: Joi.string().allow(""),

    amount: Joi.number().positive(),

    category: Joi.string(),

    expenseDate: Joi.date(),
}).min(1);

module.exports = {
    createExpenseSchema,
    updateExpenseSchema,
};