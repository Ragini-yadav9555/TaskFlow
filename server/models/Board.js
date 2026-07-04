import mongoose from "mongoose";

const boardSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Please provide board title"],
      trim: true,
      minlength: [2, "Title should be at least 2 characters"],
    },
    color: {
      type: String,
      default: "#e5e7eb",
    },
    order: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["active", "deleted"],
      default: "active",
    },
  },
  { timestamps: true },
);

const Board = mongoose.model("Board", boardSchema);

export default Board;
