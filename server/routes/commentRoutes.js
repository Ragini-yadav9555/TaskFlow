import express from "express";
import {
  getCommentsByTask,
  createComment,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/comments/task/:taskId
 * Get all comments for a task (Protected)
 */
router.get("/task/:taskId", verifyToken, getCommentsByTask);

/**
 * POST /api/comments
 * Create new comment (Protected)
 */
router.post("/", verifyToken, createComment);

/**
 * PUT /api/comments/:id
 * Update comment (Protected)
 */
router.put("/:id", verifyToken, updateComment);

/**
 * DELETE /api/comments/:id
 * Delete comment (Protected)
 */
router.delete("/:id", verifyToken, deleteComment);

export default router;
