import express from "express";

import {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

// All student routes require authentication
router.use(authenticateUser);

router.post("/", createStudent);
router.get("/", getAllStudents);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;