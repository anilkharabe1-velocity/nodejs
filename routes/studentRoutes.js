import express from "express";
const router = express.Router();

import {
  createStudent,
  getStudents,
  getStudentById,
  getStudentByEmail,
  updateStudentById,
  updateStudentByEmail,
  deleteStudentById,
  login,
} from "../controllers/studentController.js";

// CREATE STUDENT => public url
router.post("/", createStudent);

//LOGIN STUDENT => public url
router.post("/login", login);

// READ ALL => public url
router.get("/", getStudents);

// READ ONE based ON ID => public url
router.get("/:id", getStudentById);

// READ ONE based on EMAIL => public url
router.get("/email/:email", getStudentByEmail);

// UPDATE  => login => private/protected url
router.put("/:id", updateStudentById);

// UPDATE By EMAIL => login => private/protected url
router.put("/email/:email", updateStudentByEmail);

//DELETE => login => private/protected url
router.delete("/:id", deleteStudentById);

export default router;
