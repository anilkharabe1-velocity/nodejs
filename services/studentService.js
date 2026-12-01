import Student from "../models/student.js";

export const getAllStudentService = async () => {
  return await Student.find();
};

export const createStudentService = async (studentData) => {
  return await Student.insertOne(studentData);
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
