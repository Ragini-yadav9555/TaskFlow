import express from "express";
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getProjectBoards,
  getDashboardStats,
  addMember,
  removeMember,
} from "../controllers/projectController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/projects/stats
 * Get dashboard stats for current user (Protected)
 * Must be defined BEFORE /:id to avoid being matched as an id
 */
router.get("/stats", verifyToken, getDashboardStats);

/**
 * GET /api/projects
 * Get all projects (Protected)
 */
router.get("/", verifyToken, getProjects);

/**
 * GET /api/projects/:id
 * Get single project (Protected)
 */
router.get("/:id", verifyToken, getProjectById);

/**
 * POST /api/projects
 * Create new project (Protected)
 */
router.post("/", verifyToken, createProject);

/**
 * PUT /api/projects/:id
 * Update project (Protected)
 */
router.put("/:id", verifyToken, updateProject);

/**
 * DELETE /api/projects/:id
 * Delete project (Protected)
 */
router.delete("/:id", verifyToken, deleteProject);

/**
 * GET /api/projects/:id/boards
 * Get boards with tasks for a project (Protected)
 */
router.get("/:id/boards", verifyToken, getProjectBoards);

/**
 * POST /api/projects/:id/members
 * Add member to project (Protected)
 */
router.post("/:id/members", verifyToken, addMember);

/**
 * DELETE /api/projects/:id/members/:memberId
 * Remove member from project (Protected)
 */
router.delete("/:id/members/:memberId", verifyToken, removeMember);

export default router;
