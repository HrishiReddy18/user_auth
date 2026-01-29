const mongoose = require("mongoose");

const authUserSchema = new mongoose.Schema({
  fname: {
    type: String,
    //google it => mongodb validations
    required: true,
  },
  lname: {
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
});

const AuthUser = mongoose.model("AuthUser", authUserSchema);
const AuthUser1 = mongoose.model("AuthUser1", authUserSchema);

(module.exports = AuthUser), AuthUser1;
