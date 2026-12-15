const fs = require('node:fs'); // built in module 

// console.log(fs);

const content = fs.readFileSync('notes.txt', 'utf-8')

fs.writeFileSync('copy.txt', ' i just created a file using built-in fs module in node.js', 'utf-8')
fs.writeFileSync('copy1.txt', content , 'utf-8')

// if you do not want to overide the content
fs.appendFileSync('copy.txt', '\n\nhello', 'utf-8')

fs.mkdirSync('games/xyz/a', {recursive:true})
fs.rmdirSync('games/xyz/a')  // "a" directory removed

// fs.unlinkSync('copy.txt') // deletes a file 



console.log(content)

