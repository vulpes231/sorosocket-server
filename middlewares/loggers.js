import { logEvent } from "../utils/utils.js";

export function requestLogger(req, res, next) {
	const start = Date.now();

	// Log request
	const requestMessage = `REQUEST: ${req.method} ${req.url} | Origin: ${req.headers.origin} | IP: ${req.ip} | User-Agent: ${req.headers["user-agent"]}\n`;

	logEvent(requestMessage, "requests.txt").catch(console.error);

	res.on("finish", () => {
		const duration = Date.now() - start;
		const responseMessage = `RESPONSE: ${req.method} ${req.url} | Status: ${res.statusCode} | Duration: ${duration}ms\n`;
		logEvent(responseMessage, "responses.txt").catch(console.error);
	});

	next();
}

export function errorLogger(error, req, res, next) {
	const errorMessage = `ERROR: ${error.name} | Message: ${error.message} | Method: ${req.method} | URL: ${req.url} | IP: ${req.ip}\nStack: ${error.stack}\n`;

	logEvent(errorMessage, "errors.txt")
		.catch((logError) => {
			console.error("Failed to log error:", logError);
		})
		.finally(() => {
			next(error);
		});
}
