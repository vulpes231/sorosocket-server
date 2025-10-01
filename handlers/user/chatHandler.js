import { createNewChat, sendChatReply } from "../../services/chatService.js";

export const startChat = async (req, res, next) => {
	const { userId } = req.user;
	const chatData = { ...req.body, userId };
	try {
		const chat = await createNewChat(chatData);
		res.status(200).json({
			success: true,
			data: chat,
			message: "Chat created successfully!",
		});
	} catch (error) {
		next(error);
	}
};

export const handleSendMessage = (socket) => {
	socket.on("send_message", async (data) => {
		const userId = socket.userId;
		try {
			const chatData = { userId, ...data };

			const { chat, message } = await sendChatReply(chatData);

			const { chatId } = data;

			socket.to(chatId).emit("new_message", message);

			socket.emit("message_sent", {
				success: true,
				message,
				chatId,
			});
		} catch (error) {
			socket.emit("error", { message: "Failed to send message" });
		}
	});
};
