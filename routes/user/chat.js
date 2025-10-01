import { Router } from "express";

import { verifyTokenMiddleware } from "../../middlewares/validators.js";
import { startChat } from "../../handlers/user/chatHandler.js";

const router = Router();

router.route("/").post(verifyTokenMiddleware, startChat);

export default router;
