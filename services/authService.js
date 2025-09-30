import bcrypt from "bcryptjs";
import User from "../models/User";
import { ServerError, ValidationError } from "../utils/utils.js";
import jwt from "jsonwebtoken";

export async function loginSession(formData) {
	const { email, password } = formData;
	if (!email || !password)
		throw new ValidationError("Email and password are required!");
	try {
		const user = await User.findOne({ "personal.email": email });
		if (!user) {
			throw new ValidationError("Invalid email or password!");
		}

		const passMatch = await bcrypt.compare(password, user.personal.password);
		if (!passMatch) {
			throw new ValidationError("Invalid email or password!");
		}

		const accessToken = jwt.sign(
			{
				username: user.personal.username,
				userId: user._id,
			},
			process.env.ACCESS_TOKEN_SECRET,
			{ expiresIn: "1d" }
		);
		const refreshToken = jwt.sign(
			{
				username: user.personal.username,
				userId: user._id,
			},
			process.env.REFRESH_TOKEN_SECRET,
			{ expiresIn: "7d" }
		);
		return { accessToken, refreshToken };
	} catch (error) {
		if (error instanceof ValidationError) {
			throw error;
		}
		throw new ServerError("Login failed. Please try again.");
	}
}

export async function logoutSession(userId) {
	try {
	} catch (error) {
		throw new ServerError(error.message);
	}
}

export async function createAccount(formData) {
	try {
	} catch (error) {
		throw new ServerError(error.message);
	}
}
