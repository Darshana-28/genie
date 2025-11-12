import File from "../models/File.js";
import cloudinary from "../utils/cloudinary.js";
import streamifier from "streamifier";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file provided" });

    let uploadResult;
    await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "raw" },
        (error, result) => {
          if (error) reject(error);
          else {
            uploadResult = result;
            resolve();
          }
        }
      );
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    const { title, description, subject } = req.body;
    const file = await File.create({
      title,
      description,
      subject,
      fileUrl: uploadResult.secure_url,
      filePublicId: uploadResult.public_id,
      createdBy: req.user._id
    });
    res.status(201).json(file);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFiles = async (req, res) => {
  const files =
    req.user.role === "teacher"
      ? await File.find({ createdBy: req.user._id })
      : await File.find();
  res.json(files);
};

export const getFileById = async (req, res) => {
  const file = await File.findById(req.params.id);
  if (!file) return res.status(404).json({ message: "Not found" });
  res.json(file);
};
