import express from "express";
import dotenv from "dotenv";
import indexRoute from "./routes/root.js";
import cors from "cors";
import { connectDatabase, corsOptions } from "./configs/configs.js";
import cookieParser from "cookie-parser";
import { errorLogger, requestLogger } from "./middlewares/loggers.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

connectDatabase();

// middlewares
app.use(requestLogger);
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// routes
app.use("/", indexRoute);

app.listen(PORT, () =>
	console.log(`Server started on http://localhost:${PORT}`)
);

app.use(errorLogger);

app.use((error, req, res, next) => {
	res.status(error.code || 500).json({
		success: false,
		message: error.message,
		...(process.env.NODE_ENV === "development" && { stack: error.stack }),
	});
});
