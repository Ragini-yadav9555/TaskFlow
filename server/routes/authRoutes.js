import express from "express";
import multer from "multer";
import {
  register,
  login,
  getProfile,
  updateProfile,
  uploadAvatar,
  changePassword,
} from "../controllers/authController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Multer: store file in memory so we can stream it to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"), false);
    }
    cb(null, true);
  },
});

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post("/register", register);

/**
 * POST /api/auth/login
 * Login user
 */
router.post("/login", login);

/**
 * GET /api/auth/profile
 * Get current user profile (Protected)
 */
router.get("/profile", verifyToken, getProfile);

/**
 * PUT /api/auth/profile
 * Update user profile (Protected)
 */
router.put("/profile", verifyToken, updateProfile);

/**
 * POST /api/auth/avatar
 * Upload profile picture (Protected)
 */
router.post("/avatar", verifyToken, upload.single("avatar"), uploadAvatar);

/**
 * POST /api/auth/change-password
 * Change password (Protected)
 */
router.post("/change-password", verifyToken, changePassword);

export default router;
