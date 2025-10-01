import { Router } from "express";
import {
	signinAccount,
	signoutAccount,
	signupAccount,
} from "../../handlers/user/authHandlers.js";
import {
	validateSignin,
	validateSignup,
	verifyTokenMiddleware,
} from "../../middlewares/validators.js";

const router = Router();

router.route("/signin").post(validateSignin, signinAccount);
router.route("/signup").post(validateSignup, signupAccount);
router.route("/signout").put(verifyTokenMiddleware, signoutAccount);

export default router;
