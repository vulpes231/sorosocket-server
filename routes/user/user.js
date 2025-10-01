import { Router } from "express";
import { getUser, updateUser } from "../../handlers/user/userHandlers.js";
import {
	validateUserUpdate,
	verifyToken,
} from "../../middlewares/validators.js";

const router = Router();

router
	.route("/")
	.get(verifyToken, getUser)
	.put(verifyToken, validateUserUpdate, updateUser);

export default router;
