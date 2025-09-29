const express = require("express");
require("dotenv").config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.use("/health", async (req, res) => {
	try {
		res.status(200).json({ message: "Health Ok! Welcome to your new server!" });
	} catch (error) {
		throw new Error(error.message);
	}
});

app.listen(PORT, () =>
	console.log(`Server started on http://localhost:${PORT}`)
);
