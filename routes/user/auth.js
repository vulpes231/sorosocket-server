import { Router } from "express";
import {
	signinAccount,
	signoutAccount,
	signupAccount,
} from "../../handlers/user/authHandlers.js";
import {
	validateSignin,
	validateSignup,
	verifyToken,
} from "../../middlewares/validators.js";

const router = Router();

router.route("/signin").post(validateSignin, signinAccount);
router.route("/signup").post(validateSignup, signupAccount);
router.route("/signout").put(verifyToken, signoutAccount);

export default router;
