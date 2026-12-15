const http = require("http")

const server = http.createServer(function(req,res) {
    console.log('i got an incoming request');
    res.writeHead(200)
    res.end('thanks for visiting my server')
});



server.listen(8000, function(){
    console.log(`http server is up and running on port 8000`)
})

