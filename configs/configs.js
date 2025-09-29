import mongoose from "mongoose";

const allowedOrigins = ["https://mysite.com"];

export const corsOptions = {
	origin: function (origin, callback) {
		if (!origin) return callback(null, true);
		if (allowedOrigins.includes(origin)) {
			callback(null, true);
		} else {
			callback(new Error("Not allowed by CORS"), false);
		}
	},
	credentials: true,
	optionsSuccessStatus: 200,
};

export async function connectDatabase() {
	try {
		await mongoose.connect(DATABASE_URI);
	} catch (error) {
		throw new Error(error.message);
	}
}
