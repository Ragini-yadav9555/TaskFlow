import Comment from "../models/Comment.js";
import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

/**
 * Get all comments for a task
 * @route GET /api/comments/task/:taskId
 */
export const getCommentsByTask = async (req, res) => {
  try {
    const comments = await Comment.find({
      task: req.params.taskId,
      status: "active",
    })
      .populate("user", "name email avatar")
      .populate("mentions", "name email avatar")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.error("Get comments error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching comments",
      error: error.message,
    });
  }
};

/**
 * Create new comment
 * @route POST /api/comments
 */
export const createComment = async (req, res) => {
  try {
    const { taskId, message, mentions } = req.body;

    if (!taskId || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide task ID and message",
      });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const comment = await Comment.create({
      task: taskId,
      user: req.userId,
      message,
      mentions,
    });

    // Notify mentioned users
    if (mentions && mentions.length > 0) {
      for (const userId of mentions) {
        await Notification.create({
          sender: req.userId,
          receiver: userId,
          type: "comment_added",
          title: "You were mentioned in a comment",
          message: `Someone mentioned you in a comment on task: ${task.title}`,
          actionUrl: `/tasks/${taskId}`,
          relatedId: taskId,
        });
      }
    }

    // Notify task assignee (if not the commenter)
    if (task.assignedTo && task.assignedTo.toString() !== req.userId) {
      await Notification.create({
        sender: req.userId,
        receiver: task.assignedTo,
        type: "comment_added",
        title: "New comment on your task",
        message: `New comment on task: ${task.title}`,
        actionUrl: `/tasks/${taskId}`,
        relatedId: taskId,
      });
    }

    const populatedComment = await comment
      .populate("user", "name email avatar")
      .populate("mentions", "name email avatar");

    return res.status(201).json({
      success: true,
      message: "Comment created successfully",
      comment: populatedComment,
    });
  } catch (error) {
    console.error("Create comment error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating comment",
      error: error.message,
    });
  }
};

/**
 * Update comment
 * @route PUT /api/comments/:id
 */
export const updateComment = async (req, res) => {
  try {
    const { message } = req.body;

    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // Only comment owner can edit
    if (comment.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only edit your own comments",
      });
    }

    comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { message },
      { new: true, runValidators: true },
    )
      .populate("user", "name email avatar")
      .populate("mentions", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    console.error("Update comment error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating comment",
      error: error.message,
    });
  }
};

/**
 * Delete comment
 * @route DELETE /api/comments/:id
 */
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // Only comment owner can delete
    if (comment.user.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own comments",
      });
    }

    await Comment.findByIdAndUpdate(req.params.id, { status: "deleted" });

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    console.error("Delete comment error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting comment",
      error: error.message,
    });
  }
};
