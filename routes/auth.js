import { Router } from "express";
import {
	signinAccount,
	signoutAccount,
	signupAccount,
} from "../handlers/authHandlers.js";
import { verifyFormData, verifyToken } from "../middlewares/validators.js";

const router = Router();

router.route("/signin").post(verifyFormData, signinAccount);
router.route("/signup").post(verifyFormData, signupAccount);
router.route("/signout").put(verifyToken, signoutAccount);

export default router;
