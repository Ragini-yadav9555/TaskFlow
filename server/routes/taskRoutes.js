import express from "express";
import {
  getTasksByBoard,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  moveTask,
  completeTask,
  addChecklistItem,
} from "../controllers/taskController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/tasks/board/:boardId
 * Get all tasks for a board (Protected)
 */
router.get("/board/:boardId", verifyToken, getTasksByBoard);

/**
 * GET /api/tasks/:id
 * Get single task (Protected)
 */
router.get("/:id", verifyToken, getTaskById);

/**
 * POST /api/tasks
 * Create new task (Protected)
 */
router.post("/", verifyToken, createTask);

/**
 * PUT /api/tasks/:id
 * Update task (Protected)
 */
router.put("/:id", verifyToken, updateTask);

/**
 * DELETE /api/tasks/:id
 * Delete task (Protected)
 */
router.delete("/:id", verifyToken, deleteTask);

/**
 * PUT /api/tasks/:id/move
 * Move task between boards (Protected)
 */
router.put("/:id/move", verifyToken, moveTask);

/**
 * PUT /api/tasks/:id/complete
 * Mark task as complete (Protected)
 */
router.put("/:id/complete", verifyToken, completeTask);

/**
 * POST /api/tasks/:id/checklist
 * Add checklist item (Protected)
 */
router.post("/:id/checklist", verifyToken, addChecklistItem);

export default router;
