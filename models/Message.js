import mongoose, { Schema } from "mongoose";

export const messageSchema = new Schema(
	{
		content: { type: String, required: true },
		sender: { type: Schema.Types.ObjectId, required: true, ref: "User" },
		status: {
			type: String,
			enum: ["sent", "delivered", "read"],
			default: "sent",
		},
	},
	{ timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
