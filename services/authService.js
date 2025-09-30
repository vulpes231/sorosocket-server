import bcrypt from "bcryptjs";
import User from "../models/User.js";
import {
	ConflictError,
	NotFoundError,
	ServerError,
	ValidationError,
} from "../utils/utils.js";
import jwt from "jsonwebtoken";

export async function loginSession(formData) {
	const { email, password } = formData;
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
		const user = await User.findById(userId).select("-personal.password");
		if (!user) throw new NotFoundError("User not found");

		user.refreshToken = null;
		await user.save();
		return true;
	} catch (error) {
		if (error instanceof NotFoundError) {
			throw error;
		}
		throw new ServerError("Login failed. Please try again.");
	}
}

export async function createAccount(formData) {
	const { email, password, username, firstname, lastname } = formData;

	try {
		const emailTaken = await User.findOne({ "personal.email": email });
		if (emailTaken) {
			throw new ConflictError("Email already taken!");
		}
		const usernameTaken = await User.findOne({ "personal.username": username });
		if (usernameTaken) {
			throw new ConflictError("Username taken!");
		}

		const hashedPass = await bcrypt.hash(password, 10);

		const newUserData = {
			name: {
				firstname: firstname || null,
				lastname: lastname || null,
			},
			personal: {
				email: email,
				username: username,
				password: hashedPass,
			},
		};

		const user = await User.create(newUserData);
		const createdUser = user.personal.username;
		return { createdUser };
	} catch (error) {
		if (error instanceof ConflictError) {
			throw error;
		}
		throw new ServerError("Registration failed. Please try again.");
	}
}
