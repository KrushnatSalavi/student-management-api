import express from "express";
import rateLimit from "express-rate-limit";

import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/authController.js";

import { authenticateUser } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

import {
  registerSchema,
  loginSchema,
} from "../validations/authValidation.js";

const router = express.Router();

// Public routes
router.post("/register", validateRequest(registerSchema), registerUser);
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});


router.post(
  "/login",
  loginLimiter,
  validateRequest(loginSchema),
  loginUser
);
// Protected route
router.get("/profile", authenticateUser, getProfile);


 
export default router;