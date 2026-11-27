// const express = require("express"); // common js
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
import express from "express"; // es6 js
import mongoose, { Mongoose } from "mongoose";
import dotenv from "dotenv";
import Student from "./models/student.js";

const app = express();
dotenv.config();

// middleware
app.use(express.json());

// connection to actual mongo db
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Mongo Db is connected successfully");
  })
  .catch((e) => {
    console.log("Mongo db is unable to connect: ", e.message);
  });

// CREATE
app.post("/students", async (request, response) => {
  try {
    const result = await Student.insertOne(request.body);
    response.json({ success: true, response: result });
  } catch (error) {
    response.status(400).json({
      message: error.message,
    });
  }
});

// READ ALL
app.get("/students", async (req, res) => {
  try {
    const result = await Student.find();
    res.send(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// READ ONE based ON ID

app.get("/students/:id", async (req, res) => {
  try {
    // checking if the _id is valid or not
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const result = await Student.findOne({
      _id: new mongoose.Types.ObjectId(req.params.id),
    });

    if (!result) {
      return res.json({ success: true, response: [] });
    }
    res.json({ success: true, response: result });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// READ ONE based on EMAIL
app.get("/students/email/:email", async (req, res) => {
  try {
    const result = await Student.findOne({
      email: req.params.email,
    });

    if (!result) {
      return res.json({ success: true, response: [] });
    }

    res.json({ success: true, response: result });
  } catch (error) {}
  res.status(500).json({
    message: error.message,
  });
});

// UPDATE
app.put("/students/:id", async (req, res) => {
  try {
    // checking if the _id is valid or not

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const student = await Student.findByIdAndUpdate(id, req.body, {
      runValidators: true,
    });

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
});

// UPDATE By EMAIL
app.put("/students/email/:email", async (req, res) => {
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
});

//DELETE
app.delete("/students/:id", async (req, res) => {
  try {
    // checking if the _id is valid or not
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid Student ID",
      });
    }

    const student = await Student.findByIdAndDelete(id);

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
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Node.js server is working",
  });
});

// server run
app.listen(process.env.PORT, () => {
  console.log(`server running on port ${process.env.PORT}`);
});

// model
// controller
// services
// routing
// middleware

// 50 % javascript + practicle
// 20-30 % react => theory question =.> counter, watch - start -stop - counter - reset
// 10% => mongo db
// node 20/30  => basic server without mongo db + express js
