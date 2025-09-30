import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
	{
		name: {
			firstname: { type: String, required: true },
			lastname: { type: String, required: true },
		},
		personal: {
			email: { type: String, required: true, unique: true },
			username: { type: String, required: true, unique: true },
			phone: { type: String },
			password: { type: String, required: true },
		},
		address: {
			street: { type: String },
			state: { type: String },
			city: { type: String },
			zipcode: { type: String },
			country: { type: String },
		},
		kyc: {
			dob: { type: Date },
			isVerified: { type: Boolean, default: false },
			idFront: { type: String },
			idBack: { type: String },
		},
		friends: [{ type: Schema.Types.ObjectId, ref: "User" }],
		refreshToken: { type: String, default: null },
	},
	{ timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
