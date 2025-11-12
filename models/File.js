import mongoose from "mongoose";

const FileSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    subject: String,
    fileUrl: { type: String, required: true },
    filePublicId: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default mongoose.model("File", FileSchema);
