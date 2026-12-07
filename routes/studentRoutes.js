import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validate from "../middleware/schemaValidator.js";
import uploadExel from "../middleware/uploadExcel.js";

import studentRegisterSchema from "../validators/student.js";
const router = express.Router();

import {
  createStudent,
  getStudents,
  getStudentById,
  getStudentByEmail,
  updateStudentById,
  updateStudentByEmail,
  deleteStudentById,
  importStudentsFromExcel,
  login,
} from "../controllers/studentController.js";

// CREATE STUDENT => public url
router.post("/", validate(studentRegisterSchema), createStudent);

// CREATE STUDENT using FILE=> public url
router.post(
  "/uploadStudent",
  uploadExel.single("file"),
  importStudentsFromExcel,
);

//LOGIN STUDENT => public url
router.post("/login", login);

// READ ALL => public url
router.get("/", getStudents);

// READ ONE based ON ID => public url
router.get("/:id", getStudentById);

// READ ONE based on EMAIL => public url
router.get("/email/:email", getStudentByEmail);

// UPDATE  => login => private/protected url => routing level middleware
router.put("/:id", authMiddleware, updateStudentById);

// UPDATE By EMAIL => login => private/protected url => routing level middleware
router.put("/email/:email", authMiddleware, updateStudentByEmail);

//DELETE => login => private/protected url => routing level middleware
router.delete("/:id", authMiddleware, deleteStudentById);

export default router;
