import { format } from "date-fns";
import { v4 as uuidv4 } from "uuid"; // Fixed import
import fs from "fs";
import fsPromises from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function logEvent(message, fileName) {
	const currentDate = format(new Date(), "yyyy-MM-dd\tHH:mm:ss"); // Fixed date format
	const logItem = `${currentDate}\t${uuidv4()}\t${message}\n`; // Added newline

	console.log(logItem.trim()); // Remove newline for console

	try {
		const logFolder = path.join(__dirname, "..", "logs");

		if (!fs.existsSync(logFolder)) {
			await fsPromises.mkdir(logFolder, { recursive: true });
		}

		const filePath = path.join(logFolder, fileName);
		await fsPromises.appendFile(filePath, logItem, "utf-8");
		return true;
	} catch (error) {
		console.error("Logging failed:", error.message);
		throw error;
	}
}

export class CustomError extends Error {
	constructor(message, code) {
		super(message);
		this.code = code;
		this.name = this.constructor.name;
		Error.captureStackTrace(this, this.constructor);
	}
}

export class AuthError extends CustomError {
	constructor(message) {
		super(message, 401);
	}
}

export class ValidationError extends CustomError {
	constructor(message) {
		super(message, 400);
	}
}

export class AccessError extends CustomError {
	constructor(message) {
		super(message, 403);
	}
}

export class ConflictError extends CustomError {
	constructor(message) {
		super(message, 409);
	}
}

export class NotFoundError extends CustomError {
	constructor(message) {
		super(message, 404);
	}
}

export class DatabaseError extends CustomError {
	constructor(message) {
		super(message, 500);
	}
}

export class ServerError extends CustomError {
	constructor(message) {
		super(message, 500);
	}
}

export const verifyToken = (token) => {
	try {
		const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
		return {
			userId: decoded.userId,
			username: decoded.username,
		};
	} catch (error) {
		if (error.name === "TokenExpiredError") {
			throw new AuthError("Token has expired!");
		}
		if (error.name === "JsonWebTokenError") {
			throw new AccessError("Invalid token!");
		}
		throw error;
	}
};
