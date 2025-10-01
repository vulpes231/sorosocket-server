import { AuthError, verifyToken } from "../utils/utils.js";

export const socketAuth = (socket, next) => {
	try {
		const token = socket.handshake.auth.token;
		if (!token) {
			return next(new AuthError("Authentication required"));
		}

		const decoded = verifyToken(token);
		socket.userId = decoded.userId;
		socket.username = decoded.username;

		next();
	} catch (error) {
		next(new Error(error.message || "Authentication failed"));
	}
};
