const Joi = require("joi");

const updateUserRoleSchema = Joi.object({
    role: Joi.string()
        .valid("Employee", "Manager", "Finance", "Admin")
        .required(),
});

const updateUserStatusSchema = Joi.object({
    isActive: Joi.boolean().required(),
});
const createUserSchema = Joi.object({

    fullName: Joi.string()
        .trim()
        .required(),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(6)
        .required(),

    role: Joi.string()
        .valid(
            "Employee",
            "Manager",
            "Finance",
            "Admin"
        )
        .required(),

});
const resetPasswordSchema = Joi.object({

    password: Joi.string()

        .min(6)

        .required(),

});

module.exports = {

    updateUserRoleSchema,

    updateUserStatusSchema,

    createUserSchema,

    resetPasswordSchema,

};