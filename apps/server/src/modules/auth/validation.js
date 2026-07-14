const Joi = require("joi");

const registerSchema = Joi.object({
    fullName: Joi.string().trim().min(3).max(50).required(),

    email: Joi.string().email().required(),

    password: Joi.string().min(6).required(),

    role: Joi.string()
        .valid("Employee", "Manager", "Finance", "Admin")
        .optional(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),

    password: Joi.string().required(),
});

module.exports = {
    registerSchema,
    loginSchema,
};