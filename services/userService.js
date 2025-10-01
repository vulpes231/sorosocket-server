import User from "../models/User.js";
import { NotFoundError, ServerError } from "../utils/utils.js";

export async function fetchUserInfo(userId) {
	try {
		const user = await User.findById(userId).select(
			"-personal.password -refreshToken"
		);
		if (!user) throw new NotFoundError("User not found!");
		return user;
	} catch (error) {
		if (error instanceof NotFoundError) {
			throw error;
		}
		throw new ServerError(`${error.message}: Failed to get user Info!`);
	}
}

export async function editUserInfo(userData) {
	const { userId, firstname, lastname } = userData;
	try {
		const user = await User.findByIdAndUpdate(userId, {
			"name.firstname": firstname,
			"name.lastname": lastname,
		}).select("-personal.password -refreshToken");

		if (!user) throw new NotFoundError("User not found!");

		return user;
	} catch (error) {
		if (error instanceof NotFoundError) {
			throw error;
		}
		throw new ServerError(`${error.message}: Failed to get user Info!`);
	}
}

// const user = await User.findById(userId).select(
//     "-personal.password -refreshToken"
// );
// if (firstname) user.name.firstname = firstname;
// if (lastname) user.name.lastname = lastname;

// await user.save();
