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
} from "../controllers/studentController.js";

router.post("/", createStudent);

// READ ALL
router.get("/", getStudents);

// READ ONE based ON ID
router.get("/:id", getStudentById);

// READ ONE based on EMAIL
router.get("/email/:email", getStudentByEmail);

// UPDATE
router.put("/:id", updateStudentById);

// UPDATE By EMAIL
router.put("/email/:email", updateStudentByEmail);

//DELETE
router.delete("/:id", deleteStudentById);

export default router;
