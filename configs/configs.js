import mongoose from "mongoose";
import { AccessError, DatabaseError } from "../utils/utils.js";

const allowedOrigins = [
	"https://mysite.com",
	...(process.env.NODE_ENV === "development"
		? ["http://localhost:5173", "http://127.0.0.1:3000"]
		: []),
];

const DATABASE_URI = process.env.DATABASE_URI;

export const corsOptions = {
	origin: function (origin, callback) {
		console.log("Incoming origin:", origin);
		console.log("Allowed origins:", allowedOrigins);

		if (!origin) {
			console.log("No origin - allowing");
			return callback(null, true);
		}

		if (allowedOrigins.includes(origin)) {
			console.log("Origin allowed");
			callback(null, true);
		} else {
			console.log("Origin rejected");
			callback(new AccessError(`Origin ${origin} not allowed by CORS`), false);
		}
	},
	credentials: true,
	optionsSuccessStatus: 200,
};

export async function connectDatabase() {
	if (!DATABASE_URI) {
		throw new DatabaseError(
			"DATABASE_URI is not defined in environment variables"
		);
	}

	try {
		mongoose.connection.on("connected", () => {
			console.log("✅ MongoDB connected successfully");
		});

		mongoose.connection.on("error", (err) => {
			console.error("❌ MongoDB connection error:", err);
		});

		await mongoose.connect(DATABASE_URI, {
			maxPoolSize: 10,
			serverSelectionTimeoutMS: 5000,
			socketTimeoutMS: 45000,
		});
	} catch (error) {
		throw new DatabaseError(`Database connection failed: ${error.message}`);
	}
}

export async function disconnectDatabase() {
	await mongoose.disconnect();
	console.log("✅ Database disconnected");
}
