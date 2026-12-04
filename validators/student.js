import Joi from "joi";

const studentRegisterSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(8).required(),
  age: Joi.number().min(18).max(40).required(),
  course: Joi.string().trim().min(3).max(30).required(),
  address: Joi.object(),
});

export default studentRegisterSchema;

// name : should take only valid string
// course: enum [MCA, Msc, BTech]
// address: city/pincode

// {
//   name: number should not work
//   email: {

//     unique: true,
//   },
//   password:
//   age:
//   course: [MCA, Msc, BTech]
//   address: {
//     city: {

//     },
//     pincode: {

//     },
//   },
// }
