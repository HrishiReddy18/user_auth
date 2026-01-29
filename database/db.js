const mongoose = require("mongoose");

const dotenv = require("dotenv"); // take .enve
dotenv.config(); // loads .env into process

const connectDB = async () => {
  try {
    //process ====> it is the current Nodejs Runtime object
    await mongoose.connect(process.env.MONGO_URI);
    console.log(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
