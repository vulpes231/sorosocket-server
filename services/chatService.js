import Chat from "../models/Chat.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
import {
	AccessError,
	NotFoundError,
	ServerError,
	ValidationError,
} from "../utils/utils.js";

export async function createNewChat(chatData) {
	const { userId, msg, receiverId } = chatData;
	try {
		const user = await User.findById(userId);
		if (!user) throw new NotFoundError("Invalid sender!");

		const receiver = await User.findById(receiverId);
		if (!receiver) throw new NotFoundError("Invalid recipient!");

		const message = await Message.create({
			content: msg,
			sender: user._id,
			status: "sent",
		});

		const chat = await Chat.create({
			initiator: user._id,
			messages: [
				{
					_id: message._id,
					content: msg,
					sender: user._id,
					status: "sent",
				},
			],
			participants: [user._id, receiver._id],
		});

		return chat;
	} catch (error) {
		throw new ServerError(`${error.message}: Failed to create chat!`);
	}
}

export async function sendChatReply(chatData) {
	const { userId, msg, chatId } = chatData;
	try {
		const user = await User.findById(userId);
		if (!user) throw new NotFoundError("Invalid sender!");

		const chat = await Chat.findById(chatId);
		if (!chat) throw new NotFoundError("Invalid chat!");

		if (!chat.participants.includes(userId.toString())) {
			throw new AccessError("Not allowed to send messages in this chat!");
		}

		const message = await Message.create({
			content: msg,
			sender: user._id,
			status: "sent",
		});

		chat.messages.push(message);
		chat.lastMessage = message._id;
		chat.updatedAt = new Date();

		await chat.save();
		return {
			chat,
			message: await message.populate("sender", "username avatar"),
		};
	} catch (error) {
		throw new ServerError(`${error.message}: Failed to reply chat!`);
	}
}

export async function deleteChat(chatId) {
	try {
	} catch (error) {
		console.log(error);

		if (error instanceof ValidationError) {
			throw error;
		}
		throw new ServerError(`${error.message}: Failed to create chat!`);
	}
}
