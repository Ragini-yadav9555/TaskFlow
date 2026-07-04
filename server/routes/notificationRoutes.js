import express from "express";
import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../controllers/notificationController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/notifications
 * Get all notifications (Protected)
 */
router.get("/", verifyToken, getNotifications);

/**
 * GET /api/notifications/unread/count
 * Get unread notification count (Protected)
 */
router.get("/unread/count", verifyToken, getUnreadCount);

/**
 * PUT /api/notifications/:id/read
 * Mark notification as read (Protected)
 */
router.put("/:id/read", verifyToken, markAsRead);

/**
 * PUT /api/notifications/read/all
 * Mark all notifications as read (Protected)
 */
router.put("/read/all", verifyToken, markAllAsRead);

/**
 * DELETE /api/notifications/:id
 * Delete notification (Protected)
 */
router.delete("/:id", verifyToken, deleteNotification);

export default router;
