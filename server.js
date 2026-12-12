import express from "express";
import dotenv from "dotenv";
import webhook from "./src/route/webhook.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Mashal AI Backend is running!");
});

app.use("/webhook", webhook);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Mashal AI running on port ${PORT}`);
});
