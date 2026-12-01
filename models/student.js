import mongoose from "mongoose";

const studentsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  address: {
    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: Number,
      required: false,
    },
  },
});

const Student = mongoose.model("Student", studentsSchema);
export default Student;
