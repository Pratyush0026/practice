// express js

import express from "express";
const app = express();
const PORT = 8000;


app.use(express.json());

app.get("/", (req, res) => {
  // res.send("hello <h1>Pratysh</h1>");
  res.json({name:"pratyush", class:"12"})
});

app.post("/", (req, res) => {
 let  body =  req.body
 console.log(body);
  res.send("hello")
});

app.get("/about", (req, res) => {
  res.send("hello about page");
});

app.get("/contact", (req, res) => {
  res.send("hello contact page");
});
app.listen(PORT, () => {
  console.log(`server started at PORT: ${PORT}`);
});

// import http from "http";

// const PORT = 8000;

// const server = http.createServer((req, res) => {
//   if (req.url == "/") {
//     res.end("welcome to home page");
//   } else if (req.url == "/about") {
//     res.end("welcome to about page");
//   } else {
//     res.end("404 not found");
//   }
// });

// server.listen(PORT, () => {
//   console.log("server is started");
// });
