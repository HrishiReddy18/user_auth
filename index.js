const express = require("express");
const routes = require("./routes/routes");

const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./controller/database/db");

console.log(process.env.MONGO_URI);

const app = express();

//////////////////////////////////////////////////////////////
//  TypeError: Cannot destructure property 'sport' of 'req.body' as it is undefined.
//     at D:\AlgoUni\JWT_Pro\index.js:14:11
//     at Layer.handleRequest (D:\AlgoUni\JWT_Pro\node_modules\router\lib\layer.js:152:17)
//     at next (D:\AlgoUni\JWT_Pro\node_modules\router\lib\route.js:157:13)
//     at Layer.handleRequest (D:\AlgoUni\JWT_Pro\node_modules\router\lib\layer.js:152:17)
//     at D:\AlgoUni\JWT_Pro\node_modules\router\index.js:295:15
//     at processParams (D:\AlgoUni\JWT_Pro\node_modules\router\index.js:582:12)
//     at next (D:\AlgoUni\JWT_Pro\node_modules\router\index.js:291:5)
//     at Function.handle (D:\AlgoUni\JWT_Pro\node_modules\router\index.js:186:3)
///////////////////////////////////////////
app.use(express.json()); // previously body parser was used to parse the body of the request, now express.json() is used to parse the body of the request.
app.use(express.urlencoded({ extended: true }));

// calling the DB connection function
connectDB();

// ------> http://localhost:3000/
app.get("/", (req, res) => {
  res.send("Home Page");
});

app.post("/", (req, res) => {
  const { sport, country } = req.body;

  console.log(sport, country);
});

// use the routes with app.use()
app.use("/jwt", routes);
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
