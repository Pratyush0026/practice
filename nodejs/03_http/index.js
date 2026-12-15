const http = require("node:http");
const fs = require("node:fs")


const server = http.createServer(function (req, res) {
  const method = req.method;
  const path = req.url;


  const log = `\n[${Date.now}]: ${method} ${path} `;
  fs.appendFileSync('log.txt', log, 'utf-8')  

  switch (method) {
    case "GET": {
      switch (path) {
        case "/":
          res.writeHead(200).end("Hello from the server");
          return;

        case "/contact":
          res.writeHead(200).end("sure, email:pratyushnarayan17@gmail.com");
          return;

        case '/tweet':
            return res.writeHead(201).end("tweet-1\ntweet-2")
      }
    }

    break

    case "POST": {
        switch(path){
            case '/tweet':
            return res.writeHead(201).end("your tweet was created")
        }
    }
  }
  return res.writeHead(404).end("you are lost!");
});

server.listen(8000, () => console.log(`Http server is runiing on port 8000`));
