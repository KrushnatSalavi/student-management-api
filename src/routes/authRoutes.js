import express from "express";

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

router.post("/login", validateRequest(loginSchema), loginUser);

// Protected route
router.get("/profile", authenticateUser, getProfile);

export default router;