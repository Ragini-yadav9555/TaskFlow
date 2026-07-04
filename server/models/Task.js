import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    board: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Please provide task title"],
      trim: true,
      minlength: [3, "Title should be at least 3 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    dueDate: Date,
    labels: [String],
    attachments: [
      {
        url: String,
        name: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    checklist: [
      {
        _id: mongoose.Schema.Types.ObjectId,
        title: String,
        completed: { type: Boolean, default: false },
      },
    ],
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: Date,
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

const Task = mongoose.model("Task", taskSchema);

export default Task;
