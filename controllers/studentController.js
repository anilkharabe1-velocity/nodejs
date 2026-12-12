import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import xlsx from "xlsx";

import {
  getAllStudentService,
  createStudentService,
  importStudentsService,
  getStudentByIdService,
  updateStudentByIdService,
  deleteStudentByIdService,
  getStudentByEmailService,
} from "../services/studentService.js";
import Student from "../models/student.js";

import {
  cacheStudent,
  getCacheStudent,
  removeCacheStudent,
} from "../services/studentRedisService.js";

export const createStudent = async (request, response) => {
  try {
    const { password } = request.body;
    // encrypt
    const encryptedPassword = await bcrypt.hash(password, 10);
    request.body.password = encryptedPassword;

    const result = await createStudentService(request.body);
    response.json({ success: true, response: result });
  } catch (error) {
    response.status(400).json({
      message: error.message,
    });
  }
};

export const importStudentsFromExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload excel file",
      });
    }

    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = xlsx.utils.sheet_to_json(worksheet); // array

    console.log("rows", rows);

    if (rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Excel sheet is empty",
      });
    }

    // map flat excel columns to the schema shape + hash passwords
    const students = await Promise.all(
      rows.map(async (row) => ({
        name: row.name,
        email: row.email,
        password: await bcrypt.hash(String(row.password), 10),
        age: row.age,
        course: row.course,
        address: {
          city: row.city ?? row["address.city"],
          pincode: row.pincode ?? row["address.pincode"],
        },
      })),
    );

    const result = await importStudentsService(students);

    // report rows that failed validation (e.g. missing required fields)
    const failed = (result.mongoose?.validationErrors || []).map(
      (err) => err.message,
    );

    res.json({
      success: result.insertedCount > 0,
      insertedCount: result.insertedCount,
      failedCount: rows.length - result.insertedCount,
      errors: failed,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    console.log("login body:", req.body);

    const { email, password } = req.body;

    const user = await getStudentByEmailService(email);
    console.log("user", user);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password, // first it will convert into hash and then it will compare with saved hashed password
      user.password,
    );

    console.log("isPasswordValid", isPasswordValid);

    // wrong password
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // login successfull: now create a jwt token

    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
        age: user.age,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1hr",
      },
    );

    console.log("token", token);

    res.status(200).json({
      message: "login successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getStudents = async (req, res) => {
  try {
    const result = await getAllStudentService(req.query);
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
    // first find if the record is in redis, if yes then retun the response
    const cache = await getCacheStudent(id);
    console.log("cache", cache);
    if (cache) {
      return res.json({ success: true, response: cache });
    }

    const result = await getStudentByIdService(id);
    console.log("result", result);

    if (!result) {
      return res.json({ success: true, response: [] });
    }

    await cacheStudent(id, result);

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

    console.log("req.user", req.user);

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

    await removeCacheStudent(id);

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

    console.log("student._id", student._id.toString());
    await removeCacheStudent(student._id.toString());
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

    await removeCacheStudent(id);
    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// cacheStudent => create
// getCacheStudent => get
// removeCacheStudent => delete
