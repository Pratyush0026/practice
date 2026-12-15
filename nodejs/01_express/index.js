const express = require('express')

const app = express()

app.get('/', function(req, res){
    res.end('Homepage')
})

app.get('/contact', function(req, res){
    res.end('contact me at mt email address')
})

app.get('/tweets', function(req, res){
    res.end('here are your tweets')
})

app.post('/tweet', (req, res) => {
    res.status(201).end('tweet created');
});

app.listen(8000, () => console.log(`Server is running on port 8000`))