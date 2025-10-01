import Joi from "joi";
import { AuthError, ValidationError, verifyToken } from "../utils/utils.js";
import jwt from "jsonwebtoken";

const signinSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string().min(8).required(),
});

const updateUserSchema = Joi.object({
	firstname: Joi.string()
		.pattern(/^[A-Za-z\s\-']+$/)
		.required()
		.messages({
			"string.pattern.base":
				"First name should contain only letters, spaces, hyphens, and apostrophes",
		}),
	lastname: Joi.string()
		.pattern(/^[A-Za-z\s\-']+$/)
		.required()
		.messages({
			"string.pattern.base":
				"Last name should contain only letters, spaces, hyphens, and apostrophes",
		}),
});

const signupSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string()
		.min(8)
		.pattern(/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]*$/)
		.required(),
	username: Joi.string().alphanum().min(3).max(20).required(),
});

export const validateSignup = (req, res, next) =>
	validateRequest(signupSchema, req, res, next);

export const validateSignin = (req, res, next) =>
	validateRequest(signinSchema, req, res, next);

export const validateUserUpdate = (req, res, next) =>
	validateRequest(updateUserSchema, req, res, next);

function validateRequest(schema, req, res, next) {
	if (!req.body || Object.keys(req.body).length === 0) {
		return next(new ValidationError("Request body is required"));
	}

	const { error, value } = schema.validate(req.body, {
		abortEarly: false,
		stripUnknown: true,
	});

	if (error) {
		const errorMessage = error.details
			.map((detail) => detail.message)
			.join(", ");
		return next(new ValidationError(errorMessage));
	}

	req.body = value;
	next();
}

export const verifyTokenMiddleware = (req, res, next) => {
	try {
		const authHeaders = req.headers.authorization || req.headers.Authorization;

		if (!authHeaders) {
			throw new AuthError("You're not logged in!");
		}

		if (!authHeaders.startsWith("Bearer ")) {
			throw new AuthError("Invalid token format!");
		}

		const token = authHeaders.split(" ")[1];
		if (!token) {
			throw new AuthError("Token not provided!");
		}

		// Use the reusable function
		const decoded = verifyToken(token);

		req.user = {
			userId: decoded.userId,
			username: decoded.username,
		};

		next();
	} catch (error) {
		next(error);
	}
};
