import Student from "../models/student.js";

export const getAllStudentService = async () => {
  return await Student.find();
};

export const createStudentService = async (studentData) => {
  return await Student.insertOne(studentData);
};

export const importStudentsService = async (students) => {
  // rawResult: true => returns insertedCount + validation errors
  // instead of silently returning [] when rows are invalid
  return await Student.insertMany(students, {
    ordered: false,
    rawResult: true,
  });
};

export const getStudentByIdService = async (id) => {
  return await Student.findById(id);
};

export const getStudentByEmailService = async (email) => {
  return await Student.findOne({ email });
};

export const updateStudentByIdService = async (id, studentData) => {
  return await Student.findByIdAndUpdate(id, studentData, {
    runValidators: true,
  });
};

export const deleteStudentByIdService = async (id) => {
  return await Student.findByIdAndDelete(id);
};
