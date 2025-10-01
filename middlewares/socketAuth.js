// middlewares/socketAuth.js
import { verifyToken } from "../utils/tokenUtils.js";

export const socketAuth = (socket, next) => {
	try {
		const token = socket.handshake.auth.token;
		if (!token) {
			return next(new Error("Authentication required"));
		}

		const decoded = verifyToken(token);
		socket.userId = decoded.userId;
		socket.username = decoded.username;

		next();
	} catch (error) {
		next(new Error(error.message || "Authentication failed"));
	}
};
