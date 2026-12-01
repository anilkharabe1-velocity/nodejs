import Student from "../models/student.js";
import mongoose from "mongoose";
import {
  getAllStudentService,
  createStudentService,
  getStudentByIdService,
  updateStudentByIdService,
  deleteStudentByIdService,
  getStudentByEmailService,
} from "../services/studentService.js";

export const createStudent = async (request, response) => {
  try {
    const result = await createStudentService(request.body);
    response.json({ success: true, response: result });
  } catch (error) {
    response.status(400).json({
      message: error.message,
    });
  }
};

export const getStudents = async (req, res) => {
  try {
    const result = await getAllStudentService();
    res.send(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    // checking if the _id is valid or not
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const result = await getStudentByIdService(id);

    if (!result) {
      return res.json({ success: true, response: [] });
    }
    res.json({ success: true, response: result });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getStudentByEmail = async (req, res) => {
  try {
    const result = await getStudentByEmailService(req.params.email);

    if (!result) {
      return res.json({ success: true, response: [] });
    }

    res.json({ success: true, response: result });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateStudentById = async (req, res) => {
  try {
    // checking if the _id is valid or not

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const student = await updateStudentByIdService(id, req.body);

    if (!student) {
      return res.status(400).json({
        message: "Student not found with Id: " + id,
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateStudentByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const student = await Student.findOneAndUpdate({ email: email }, req.body, {
      runValidators: true,
    });

    if (!student) {
      return res.status(400).json({
        message: "Student not found with email: " + email,
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteStudentById = async (req, res) => {
  try {
    // checking if the _id is valid or not
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const student = await deleteStudentByIdService(id);

    if (!student) {
      return res.status(400).json({
        message: "Student not found with Id: " + id,
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
