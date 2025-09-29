import { Router } from "express";

const router = Router();

router.route("/").get(async (req, res) => {
	try {
		res
			.status(200)
			.json({ message: "Server up and running.", success: true, data: null });
	} catch (error) {
		res
			.status(500)
			.json({ message: error.message, success: false, data: null });
	}
});

export default router;
