import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import { notFound } from "./middleware/notFoundMiddleware.js";
import helmet from "helmet";

const app = express();

// Security middleware
app.use(helmet());

// Request body limits
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.use(cors());

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Management API is running!",
    });
});

// Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy",
        timestamp: new Date(),
    });
});

app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;