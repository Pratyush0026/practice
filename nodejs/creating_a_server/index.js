const http = require("node:http");

const server = http.createServer(function (req, res) {
  console.log(`incoming request at [${Date.now()}] `);
  //   console.log(req.headers);
  console.log(req.url);

  switch (req.url) {
    case "/":
      res.writeHead(200);

      return res.end(`Homepage`);

    case "/contact-us":
      res.writeHead(200);

      return res.end(`contact me at pratyushnarayan17@gmail.com`);

    case "/about":
      res.writeHead(200);

      return res.end("i am a software developer");

    default:
      res.writeHead(404);
      res.end("you are lost");
  }
});

server.listen(8000, () => console.log("server is running on port 8000"));
