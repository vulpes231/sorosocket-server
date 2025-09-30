import Joi from "joi";
import { AuthError, ValidationError } from "../utils/utils.js";
import jwt from "jsonwebtoken";

const signinSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string().min(8).required(),
});

const signupSchema = Joi.object({
	email: Joi.string().email().required(),
	password: Joi.string()
		.min(8)
		.pattern(/^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]*$/)
		.required(),
	username: Joi.string().alphanum().min(3).max(20).required(),
});

export const verifyFormData = (req, res, next) => {
	// Check if body exists
	if (!req.body || Object.keys(req.body).length === 0) {
		return next(new ValidationError("Request body is required"));
	}

	try {
		const isSignin = req.url.includes("signin");
		const schema = isSignin ? signinSchema : signupSchema;

		const { error, value } = schema.validate(req.body);

		if (error) {
			throw new ValidationError(error.details[0].message);
		}

		req.body = value;
		next();
	} catch (error) {
		next(error);
	}
};

export const verifyToken = (req, res, next) => {
	try {
		const authHeaders = req.headers.authorization || req.headers.Authorization;

		if (!authHeaders) {
			throw new AuthError("Authorization header required!");
		}

		if (!authHeaders.startsWith("Bearer ")) {
			throw new AuthError("Invalid token format! Use: Bearer <token>");
		}

		const token = authHeaders.split(" ")[1];
		if (!token) {
			throw new AuthError("Token not provided!");
		}

		const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

		req.user = {
			userId: decoded.userId,
			username: decoded.username,
		};

		next();
	} catch (error) {
		if (error.name === "TokenExpiredError") {
			return next(new AuthError("Token has expired!"));
		}
		if (error.name === "JsonWebTokenError") {
			return next(new AuthError("Invalid token!"));
		}

		next(error);
	}
};
