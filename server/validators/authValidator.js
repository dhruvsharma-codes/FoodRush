const Joi = require("joi");

exports.registerValidator = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    phone: Joi.string().pattern(/^[6-9]\d{9}$/).optional().messages({
      "string.pattern.base": "Enter a valid 10-digit Indian phone number.",
    }),
  });
  return schema.validate(data);
};

exports.loginValidator = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });
  return schema.validate(data);
};

exports.resetPasswordValidator = (data) => {
  const schema = Joi.object({
    password: Joi.string().min(8).required(),
    confirmPassword: Joi.any().valid(Joi.ref("password")).required().messages({
      "any.only": "Passwords do not match.",
    }),
  });
  return schema.validate(data);
};