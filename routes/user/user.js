import { Router } from "express";
import { getUser, updateUser } from "../../handlers/user/userHandlers.js";
import {
	validateUserUpdate,
	verifyTokenMiddleware,
} from "../../middlewares/validators.js";

const router = Router();

router
	.route("/")
	.get(verifyTokenMiddleware, getUser)
	.put(verifyTokenMiddleware, validateUserUpdate, updateUser);

export default router;
