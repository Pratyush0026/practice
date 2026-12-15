const fs = require("node:fs")


// task: read the content of notes.txt file

console.log('Start of Script')

//sync => blocking operations
// const contents = fs.readFileSync('notes.txt', 'utf-8')
// console.log("Contents:", contents)


// Async => non blocking 
fs.readFile('notes.txt', 'utf-8', function(error,data){

    if(error) console.log(error)
    else console.log("data got", data)    
})

console.log("end of script")