import Task from "../models/Task.js";
import Board from "../models/Board.js";
import Project from "../models/Project.js";
import Notification from "../models/Notification.js";

/**
 * Get all tasks for a board
 * @route GET /api/tasks/board/:boardId
 */
export const getTasksByBoard = async (req, res) => {
  try {
    const tasks = await Task.find({
      board: req.params.boardId,
      status: "active",
    })
      .populate("assignedTo", "name email avatar")
      .sort({ order: 1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tasks",
      error: error.message,
    });
  }
};

/**
 * Get single task by ID
 * @route GET /api/tasks/:id
 */
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email avatar")
      .populate("board");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    console.error("Get task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching task",
      error: error.message,
    });
  }
};

/**
 * Create new task
 * @route POST /api/tasks
 */
export const createTask = async (req, res) => {
  try {
    const { boardId, title, description, priority, dueDate, labels } = req.body;

    if (!boardId || !title) {
      return res.status(400).json({
        success: false,
        message: "Please provide board ID and task title",
      });
    }

    const board = await Board.findById(boardId);
    if (!board) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    const task = await Task.create({
      board: boardId,
      title,
      description,
      priority,
      dueDate,
      labels,
    });

    const populatedTask = await task.populate(
      "assignedTo",
      "name email avatar",
    );

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: populatedTask,
    });
  } catch (error) {
    console.error("Create task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating task",
      error: error.message,
    });
  }
};

/**
 * Update task
 * @route PUT /api/tasks/:id
 */
export const updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // If assigning to user, create notification
    if (
      req.body.assignedTo &&
      req.body.assignedTo !== task.assignedTo?.toString()
    ) {
      await Notification.create({
        sender: req.userId,
        receiver: req.body.assignedTo,
        type: "task_assigned",
        title: "Task assigned to you",
        message: `You have been assigned task: ${task.title}`,
        actionUrl: `/tasks/${task._id}`,
        relatedId: task._id,
      });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("assignedTo", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    console.error("Update task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating task",
      error: error.message,
    });
  }
};

/**
 * Delete task
 * @route DELETE /api/tasks/:id
 */
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await Task.findByIdAndUpdate(req.params.id, { status: "deleted" });

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Delete task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting task",
      error: error.message,
    });
  }
};

/**
 * Move task between boards
 * @route PUT /api/tasks/:id/move
 */
export const moveTask = async (req, res) => {
  try {
    const { boardId, order } = req.body;

    if (!boardId) {
      return res.status(400).json({
        success: false,
        message: "Please provide board ID",
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { board: boardId, order },
      { new: true },
    ).populate("assignedTo", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Task moved successfully",
      task,
    });
  } catch (error) {
    console.error("Move task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error moving task",
      error: error.message,
    });
  }
};

/**
 * Mark task as complete
 * @route PUT /api/tasks/:id/complete
 */
export const completeTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        isCompleted: true,
        completedAt: new Date(),
      },
      { new: true },
    ).populate("assignedTo", "name email avatar");

    return res.status(200).json({
      success: true,
      message: "Task marked as complete",
      task,
    });
  } catch (error) {
    console.error("Complete task error:", error);
    return res.status(500).json({
      success: false,
      message: "Error completing task",
      error: error.message,
    });
  }
};

/**
 * Add checklist item to task
 * @route POST /api/tasks/:id/checklist
 */
export const addChecklistItem = async (req, res) => {
  try {
    const { title } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    task.checklist.push({
      _id: new Object(),
      title,
      completed: false,
    });

    await task.save();

    return res.status(200).json({
      success: true,
      message: "Checklist item added",
      task,
    });
  } catch (error) {
    console.error("Add checklist error:", error);
    return res.status(500).json({
      success: false,
      message: "Error adding checklist item",
      error: error.message,
    });
  }
};
