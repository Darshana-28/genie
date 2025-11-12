import express from "express";
import multer from "multer";
import { protect, authorize } from "../middleware/auth.js";
import { uploadFile, getFiles, getFileById } from "../controllers/fileController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", protect, authorize("teacher"), upload.single("file"), uploadFile);
router.get("/", protect, getFiles);
router.get("/:id", protect, getFileById);

export default router;
