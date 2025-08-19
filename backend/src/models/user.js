import mongoose from "mongoose";
import Joi from "joi";

export const User = mongoose.model(
  "user",
  new mongoose.Schema({
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  })
);

export const signupValidation = (user) => {
  const userValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  return userValidation.validate(user);
};

export const loginValidation = (user) => {
  const userValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });

  return userValidation.validate(user);
}