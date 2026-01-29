const express = require("express");
const { register, login } = require("../controller/authController");
const router = express.Router();

//router.get( path, arrow_function)

// router.get("/register", (req, res) => {
//   res.send("Register Page");
// });

router.post("/register", register);

// router.get("/login", (req, res) => {
//   res.send("Login Page");
// });

router.get("/login", login);

module.exports = router;
