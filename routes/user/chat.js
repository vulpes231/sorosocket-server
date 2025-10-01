import { Router } from "express";

import { verifyToken } from "../../middlewares/validators.js";
import { startChat } from "../../handlers/user/chatHandler.js";

const router = Router();

router.route("/").post(verifyToken, startChat);

export default router;
