const Joi = require("joi");

const updateUserRoleSchema = Joi.object({
    role: Joi.string()
        .valid("Employee", "Manager", "Finance", "Admin")
        .required(),
});

const updateUserStatusSchema = Joi.object({
    isActive: Joi.boolean().required(),
});

module.exports = {
    updateUserRoleSchema,
    updateUserStatusSchema,
};