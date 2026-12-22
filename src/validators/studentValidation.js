import { z } from "zod";

export const createStudentSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  age: z.coerce.number().int().min(1, "Age must be at least 1").max(120, "Invalid age"),
  course: z.string().trim().min(2, "Course is required"),
});

export const updateStudentSchema = createStudentSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required for update"
  );