// const express = require("express"); // common js
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
import express from "express"; // es6 js
import mongoose, { Mongoose } from "mongoose";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";
import { connectRedis } from "./config/redis.js";

const app = express();
dotenv.config();

// middleware - inbuild middleware -  application level middleware
app.use(express.json()); // post methods

// connection to actual mongo db
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Mongo Db is connected successfully");
  })
  .catch((e) => {
    console.log("Mongo db is unable to connect: ", e.message);
  });

connectRedis();

// custum middleware: application level middleware
function logger(req, res, next) {
  console.log("Method: ", req.method);
  console.log("URL: ", req.url);
  console.log("Time:", new Date());
  next();
}
app.use(logger);

app.use("/students", studentRoutes);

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

// const student = "Aniket";

// student:1 = "Aniket";
// student:2 = "Saee";

// product:1 ="Mac";
// product:2="Samsung";
// product:3 = "Mobile"

// 1000

// 1001;
// const user = {
//   name: "Karn",
//   age: 30,
//   email: "karn@gmail.com",
// };

// HGET;
