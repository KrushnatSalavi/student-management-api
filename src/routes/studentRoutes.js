import express from "express";

import {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

import { authenticateUser } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

import {
  createStudentSchema,
  updateStudentSchema,
} from "../validations/studentValidation.js";

const router = express.Router();

// All student routes require authentication
router.use(authenticateUser);

// Create student
router.post("/", validateRequest(createStudentSchema), createStudent);

// Get all students
router.get("/", getAllStudents);

// Update student
router.put("/:id", validateRequest(updateStudentSchema), updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

export default router;