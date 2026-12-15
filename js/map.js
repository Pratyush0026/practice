const numbers =[1,2,3,4,5,6]
const double = numbers.map(num=> num*2)
console.log(double)


const newNumbers=[1,2,3,4,5,6]
const even = newNumbers.filter(num=> num%2 ===0)
console.log(even)


const cart = numbers.reduce((accumulator,num)=> accumulator +num, 0)
console.log(cart)