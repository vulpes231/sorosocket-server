import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createServer } from "http";
import {
	connectDatabase,
	corsOptions,
	disconnectDatabase,
} from "./configs/configs.js";
import cookieParser from "cookie-parser";
import { errorLogger, requestLogger } from "./middlewares/loggers.js";

//router files
import indexRoute from "./routes/root.js";
import authRoute from "./routes/user/auth.js";
import userRoute from "./routes/user/user.js";
import chatRoute from "./routes/user/chat.js";
import { setupWebSockets } from "./sockets/setup.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();
const server = createServer(app);

setupWebSockets(server);

// ========== MIDDLEWARE ==========

// 1. Logging first
app.use(requestLogger);

// 2. Security & Parsing
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// ========== ROUTES ==========
app.use("/", indexRoute);
app.use("/auth", authRoute);
app.use("/user", userRoute);
app.use("/chat", chatRoute);

// 2. Error logger middleware
app.use(errorLogger);

// 3. Final error handler
app.use((error, req, res, next) => {
	res.status(error.code || 500).json({
		success: false,
		message: error.message,
		...(process.env.NODE_ENV === "development" && { stack: error.stack }),
	});
});

// ========== SERVER START ==========
async function startServer() {
	try {
		await connectDatabase();

		server.listen(PORT, () =>
			console.log(`Server started on http://localhost:${PORT}`)
		);
	} catch (error) {
		console.error("💥 Failed to start server:", error.message);
		await disconnectDatabase();
		process.exit(1);
	}
}

async function gracefulShutdown() {
	console.log("🛑 Shutting down gracefully...");

	try {
		await disconnectDatabase();
		console.log("✅ Database disconnected");
	} catch (error) {
		console.error("❌ Error during database disconnect:", error);
	}

	process.exit(0);
}

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);

startServer();
