import prisma from "../config/prisma.js";

// CREATE STUDENT
export const createStudent = async (req, res) => {
  try {
    const { name, email, age, course } = req.body;

    if (!name || !email || !age || !course) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const student = await prisma.student.create({
      data: {
        name,
        email,
        age: Number(age),
        course,
        createdById: req.user.id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    console.error("Create student error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Student email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET ALL STUDENTS
export const getAllStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      where: {
        createdById: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error("Get students error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// ------------
// Add Update and Delete Operations
// ------------------

// UPDATE STUDENT
export const updateStudent = async (req, res) => {
  try {
    const studentId = Number(req.params.id);
    const { name, email, age, course } = req.body;

    if (!Number.isInteger(studentId) || studentId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const existingStudent = await prisma.student.findFirst({
      where: {
        id: studentId,
        createdById: req.user.id,
      },
    });

    if (!existingStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const student = await prisma.student.update({
      where: {
        id: studentId,
      },
      data: {
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(age !== undefined && { age: Number(age) }),
        ...(course !== undefined && { course }),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    console.error("Update student error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Student email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE STUDENT
export const deleteStudent = async (req, res) => {
  try {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const existingStudent = await prisma.student.findFirst({
      where: {
        id: studentId,
        createdById: req.user.id,
      },
    });

    if (!existingStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await prisma.student.delete({
      where: {
        id: studentId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("Delete student error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

