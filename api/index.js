import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import connectDB from "../config/db.js";

// Routes
import authRoutes from "../routes/auth.routes.js";
import fileRoutes from "../routes/file.routes.js";
import materialRoutes from "../routes/material.routes.js";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Log which DB we are connected to
mongoose.connection.once("open", () => {
  console.log("Connected to Database:", mongoose.connection.name);
});

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// -----------------------------
// ✅ Mount all routes under /api
// -----------------------------
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/materials", materialRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("StudyGeni Backend is Running Successfully!");
});

// Export the app for Vercel serverless function
export default app;

// For local development (optional)
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
