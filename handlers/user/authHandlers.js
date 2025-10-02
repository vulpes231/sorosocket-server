import {
	createAccount,
	loginSession,
	logoutSession,
} from "../../services/authService.js";

export const signupAccount = async (req, res, next) => {
	const formData = req.body;
	try {
		const { username } = await createAccount(formData);
		res.status(200).json({
			success: true,
			data: username,
			message: "Registration success.",
		});
	} catch (error) {
		next(error);
	}
};

export const signinAccount = async (req, res, next) => {
	const formData = req.body;
	try {
		const { accessToken, refreshToken } = await loginSession(formData);

		res.cookie("jwt", refreshToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production", // Dynamic secure flag
			sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
			maxAge: 1000 * 60 * 60 * 24,
			path: "/",
		});

		res.status(200).json({
			success: true,
			token: accessToken,
			data: null,
			message: "Login success.",
		});
	} catch (error) {
		next(error);
	}
};

export const signoutAccount = async (req, res, next) => {
	const { userId } = req.user;
	try {
		const isLoggedOut = await logoutSession(userId);

		if (isLoggedOut) {
			res.clearCookie("jwt", {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production", // Must match signin
				sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // Must match signin
				path: "/", // Must match signin
			});
		}

		res.status(200).json({
			success: true,
			data: null,
			message: "Logout success.",
		});
	} catch (error) {
		next(error);
	}
};
