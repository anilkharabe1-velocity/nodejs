import Student from "../models/student.js";

export const getAllStudentService = async (query) => {
  const { limit, skip, sort, ...filter } = query;

  console.log(filter);

  return await Student.find(filter)
    .select("-password")
    .limit(Number(limit))
    .skip(Number(skip))
    .sort(sort); // 1/-1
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
  return await Student.findById(id).select("-password");
};

export const getStudentByEmailService = async (email) => {
  return await Student.findOne({ email }).select("-password");
};

export const updateStudentByIdService = async (id, studentData) => {
  return await Student.findByIdAndUpdate(id, studentData, {
    runValidators: true,
  });
};

export const deleteStudentByIdService = async (id) => {
  return await Student.findByIdAndDelete(id);
};
