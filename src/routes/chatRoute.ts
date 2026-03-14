import express from "express";
import upload from "../config/multer";
import { chatController } from "../controllers/chatController";

const router = express.Router();

router.post("/", upload.single("audio"), chatController);

export default router;
