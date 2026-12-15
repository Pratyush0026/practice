console.log("Starting index.js");
const express = require("express");
const { error } = require("node:console");
const {loggerMiddleware} = require("./middleware/logger")

const bookRouter = require("./routes/books.routes");

const app = express();
const PORT = 8000;

//middlewares (plugins)

app.use(express.json());
app.use(loggerMiddleware);

// app.use(function (req, res, next) {
//   console.log("I am middleware A");
//   // return res.json({message:'i am middleware A'})
//   next();
// });

// app.use(function (req, res, next) {
//   console.log("I am middleware B");
//   // return res.json({message:'i am middleware B'})

//   next();
// });

//Routes
app.use("/books", bookRouter);

app.listen(PORT, () => console.log(`Http server is running on port ${PORT}`));
