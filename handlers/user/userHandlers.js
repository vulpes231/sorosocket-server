import { editUserInfo, fetchUserInfo } from "../../services/userService.js";

export const getUser = async (req, res, next) => {
	const { userId } = req.user;
	try {
		const user = await fetchUserInfo(userId);
		res.status(200).json({
			success: true,
			data: user,
			message: "User info fetched successfully.",
		});
	} catch (error) {
		next(error);
	}
};

export const updateUser = async (req, res, next) => {
	const { userId } = req.user;
	try {
		const userData = { ...req.body, userId };
		await editUserInfo(userData);

		res.status(200).json({
			success: true,
			data: null,
			message: "User info updated successfully.",
		});
	} catch (error) {
		next(error);
	}
};
