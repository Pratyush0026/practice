// const {Buffer} = require("buffer")

// // const buf = Buffer.alloc(4)
// // console.log(buf)

// const buf = Buffer.from("hello pratyush")
// // console.log(buf)
// // console.log(buf.toString())

// const bufTwo = Buffer.allocUnsafe(10)
// console.log(bufTwo)


// const buf = Buffer.alloc(10)
// buf.write("hello")
// console.log(buf.toString())

// const buf = Buffer.from("pratyush narayan")
// console.log(buf.toString())
// console.log(buf.toString('utf-8', 0,4))


// const buf = Buffer.from("pratyush")
// console.log(buf)
// buf[0] = 0x4A
// console.log(buf)
// console.log(buf.toString())

const buf1 = Buffer.from("pratyush")
const buf2 = Buffer.from(" narayan")
const merged = Buffer.concat([buf1, buf2])
console.log(merged.toString())
console.log(merged.length)



