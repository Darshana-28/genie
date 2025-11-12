import express from "express";
import { protect } from "../middleware/auth.js";
import { getSummary, getQuiz } from "../controllers/aiController.js";

const router = express.Router();
router.get("/files/:id/summary", protect, getSummary);
router.get("/files/:id/quiz", protect, getQuiz);
export default router;
