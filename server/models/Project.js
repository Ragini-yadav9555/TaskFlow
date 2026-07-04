import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide project title"],
      trim: true,
      minlength: [3, "Title should be at least 3 characters"],
      maxlength: [100, "Title should not exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description should not exceed 1000 characters"],
      default: "",
    },
    color: {
      type: String,
      default: "#3b82f6",
      match: [/^#[0-9a-f]{6}$/i, "Please provide a valid hex color"],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    isArchived: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["active", "archived", "deleted"],
      default: "active",
    },
  },
  { timestamps: true },
);

// Ensure owner is in members array
projectSchema.pre("save", async function (next) {
  if (!this.members.includes(this.owner)) {
    this.members.push(this.owner);
  }
  next();
});

const Project = mongoose.model("Project", projectSchema);

export default Project;
