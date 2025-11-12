import axios from "axios";
import File from "../models/File.js";
import dotenv from "dotenv";
dotenv.config();

/**
 * Calls Gemini API to generate text (summary) or quiz content.
 */
async function callGemini(fileText, type) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY not set in environment!");
  }

  const modelName = "gemini-2.5-flash";          // <-- update if needed
  const endpoint =
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;

  const promptText =
    type === "summary"
      ? `Summarize the following text clearly and concisely for study notes:\n\n${fileText}`
      : `Create 5 multiple-choice quiz questions (with 4 options each and mark the correct answer) based on the following text:\n\n${fileText}`;

  const payload = {
    contents: [
      {
        parts: [
          { text: promptText }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 500
    }
  };

  const url = `${endpoint}?key=${process.env.GEMINI_API_KEY}`;

  const res = await axios.post(url, payload, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  const text = res.data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return text ?? "No output";
}

/**
 * Route handler for summary generation
 */
export const getSummary = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    const summary = await callGemini(file.fileUrl, "summary");
    res.json({ summary });
  } catch (err) {
    console.error("Error generating summary:", err.response?.data ?? err.message);
    res.status(500).json({ message: err.message });
  }
};

/**
 * Route handler for quiz generation
 */
export const getQuiz = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    const quiz = await callGemini(file.fileUrl, "quiz");
    res.json({ quiz });
  } catch (err) {
    console.error("Error generating quiz:", err.response?.data ?? err.message);
    res.status(500).json({ message: err.message });
  }
};
