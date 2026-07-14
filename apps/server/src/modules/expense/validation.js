const Joi = require("joi");

const createExpenseSchema = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),

    description: Joi.string().allow("").optional(),

    amount: Joi.number().positive().required(),

    category: Joi.string().required(),

    expenseDate: Joi.date().required(),
});

module.exports = {
    createExpenseSchema,
};