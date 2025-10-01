import mongoose, { Schema } from "mongoose";
import { messageSchema } from "./Message.js";

const chatSchema = new Schema(
	{
		initiator: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		participants: [
			{
				type: Schema.Types.ObjectId,
				ref: "User",
				required: true,
			},
		],
		messages: [messageSchema],
		lastMessage: {
			type: Schema.Types.ObjectId,
			ref: "Message",
		},
		isGroupChat: {
			type: Boolean,
			default: false,
		},
	},
	{ timestamps: true }
);

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;
