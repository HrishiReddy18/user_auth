const AuthUser = require("../model/authUser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { fname, lname, email: email_prop, password } = req.body;

  if (!fname || !lname || !email_prop || !password) {
    return res.status(400).json({ message: "All fields are required" });
    // res.send("message: All fields are required");
  }

  const existingUser = await AuthUser.findOne({ email: email_prop });

  // check if user exists
  if (existingUser) {
    return res.status(409).json({ message: "User Found, 409 Conflict" });

    console.log("user not exists");
  }

  // encrypt the password
  const hashPassword = await bcrypt.hashSync(password, 10);

  // save the data
  const user = await AuthUser.create({
    fname,
    lname,
    password: hashPassword,
    email: email_prop,
  });
  console.log(fname, lname, email_prop, password);

  // return res
  //   .status(204)
  //   .json({ message: "User is created", user, existingUser });

  // return res
  //   .status(200)
  //   .json({ message: "User is created", user, existingUser });

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.SECRET_KEY
  );

  // since not to show the password
  user.password = undefined;
  return res.status(201).json({ message: "User is created", user, token });
};

const login = (req, res) => {
  res.send("Login Page");
};

module.exports = { register, login };
