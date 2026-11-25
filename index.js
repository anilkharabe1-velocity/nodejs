// const express = require("express"); // common js
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
import express from "express"; // es6 js
import mongoose from "mongoose";
import dotenv from "dotenv";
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

const students = mongoose.connection.collection("students");

// CREATE
app.post("/students", async (request, response) => {
  const result = await students.insertOne(request.body);
  response.json({ success: true, response: result });
});

// READ ALL
app.get("/students", async (req, res) => {
  const result = await students.find().toArray();
  res.send(result);
});

// READ ONE based ON ID

app.get("/students/:id", async (req, res) => {
  console.log("req params", req.params.id);
  const result = await students.findOne({
    _id: new mongoose.Types.ObjectId(req.params.id),
  });
  res.json({ success: true, response: result });
});

// READ ONE based on EMAIL
app.get("/students/email/:email", async (req, res) => {
  console.log("req params", req.params.email);
  const result = await students.findOne({
    email: req.params.email,
  });
  res.json({ success: true, response: result });
});

// UPDATE
app.put("/students/:id", async (req, res) => {
  const result = await students.updateOne(
    {
      _id: new mongoose.Types.ObjectId(req.params.id),
    },
    {
      $set: req.body,
    },
  );
  res.json(result);
});

// UPDATE
app.put("/students/email/:email", async (req, res) => {
  console.log();
  const result = await students.updateOne(
    {
      email: req.params.email,
    },
    {
      $set: req.body,
    },
  );
  res.json(result);
});

//DELETE
app.delete("/students/:id", async (req, res) => {
  const result = await students.deleteOne({
    _id: new mongoose.Types.ObjectId(req.params.id),
  });

  res.json(result);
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
