const Joi = require("joi");

const updateUserRoleSchema = Joi.object({
    role: Joi.string()
        .valid("Employee", "Manager", "Finance", "Admin")
        .required(),
});

module.exports = {
    updateUserRoleSchema,
};