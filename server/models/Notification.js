import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "task_assigned",
        "comment_added",
        "due_date_near",
        "project_invitation",
        "task_completed",
        "project_member_added",
      ],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: String,
    isRead: {
      type: Boolean,
      default: false,
    },
    actionUrl: String,
    relatedId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true },
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
