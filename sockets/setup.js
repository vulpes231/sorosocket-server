// sockets/setup.js
import { Server } from "socket.io";
import { handleSendMessage } from "../handlers/user/chatHandler.js";
import { socketAuth } from "../middlewares/socketAuth.js";

export const setupWebSockets = (server) => {
	const io = new Server(server, {
		cors: {
			origin: process.env.CLIENT_URL,
			methods: ["GET", "POST"],
		},
	});

	// Apply auth middleware
	io.use(socketAuth);

	io.on("connection", (socket) => {
		console.log(`User ${socket.username} connected`);

		// Register socket event handlers
		handleSendMessage(socket);

		// Add more socket handlers as needed
		socket.on("typing_start", (data) => {
			socket.to(data.chatId).emit("user_typing", { userId: socket.userId });
		});

		socket.on("disconnect", () => {
			console.log(`User ${socket.username} disconnected`);
		});
	});

	return io;
};
