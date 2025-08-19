import Joi from "joi";

let email = Joi.string().email().required().trim().pattern(/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i).messages({
        "string.empty": "Please, enter your email !",
        "string.email": "Email is invalid !",
        "string.pattern.base": "Email is invalid !",
        "any.required": "Email is required !",
});

let password = Joi.string().required().min(8).max(15).trim().pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/). messages({
        "string.empty": "Please, enter the password !",
        "string.pattern.base": "Password must contain at least one uppercase, one lowercase, one number, and one special character !",
        "any.required": "Password is required !",
        "string.min": "The password has to be at least 8 characters long !"
});

export const registerValidator = Joi.object({
    firstname: Joi.string().required().alphanum().trim().messages({
        "string.empty": "Please, enter the your firstname !",
        "any.required": "Firstname is required !"
    }),
    lastname: Joi.string().required().alphanum().trim().messages({
        "string.empty": "Please, enter the your lastname !",
        "any.required": "Lastname is required !"
    }),
    username: Joi.string().required().trim().messages({
        "string.empty": "Please, enter the your username !",
        "any.required": "Username is required !"
    }),
    email,
    password,
    age: Joi.number().min(18).required().messages({
        "any.required": "Age is required !",
        "number.min": "The user has to be at least 18 y.o."
    }),
    gender: Joi.string().required().trim().valid("male", "female").messages({
        "any.required": "Gender is required",
        "any.only": "Wrong gender value !",
    })
})

export const loginValidator = Joi.object({
    email,
    password
});