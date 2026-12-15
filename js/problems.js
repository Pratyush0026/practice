// // // print individual elemnets of array

// function printArray(arr){
//     for(let i=0; i<arr.length; i ++){
//         if(Array.isArray(arr[i])){
//             printArray(arr[i])
//         }
//         else{
//             console.log(arr[i])
//         }
//     }
// }

// const arr = [1,[2,[3,4],5],6]
// printArray(arr)

// // reverse words in a string
// function reverseWords(str){
//  return  str.split(' ').reverse().join(' ')
// }

// console.log(reverseWords("my name is pratyush narayan"))

// // check plaindrome

// function checkPalindrome(str){
//  const reversed =  str.split().reverse().join();
//   return str === reversed
// }

// console.log(checkPalindrome("racecar"))

//balanced parenthesis

// function balancedParentheses(str){
//     let stack = [];
//     let pairs = {
//         ")":"(",
//         "}":"{",
//         "]":"["
//     }

//     for (let char of str){
//         if(["(","{","["].includes(char)){
//             stack.push(char)
//         }
//         else if(stack.pop()!== pairs[char]){
//             return false
//         }
//     }

//     return stack.length === 0

// }

// let str1 = "[{()}]"
// let str2 = "[{()]"

// console.log(balancedParentheses(str2))

// // remove duplicates from an array
// function removeDuplicates(arr){
//     let result = []
//     for(let i=0; i<arr.length; i++){
//         if(!result.includes(arr[i])){
//             result.push(arr[i])
//         }
//     }

//     return result.sort()
// }

// let arr = [1,1,3,4,2,4,5,5,6,2,4,6,3]
// console.log(removeDuplicates(arr))

// // Find the Largest Sum of Contiguous Subarray (Kadane’s Algorithm)
// function maxSubArraySum(arr){
//     let maxSum =arr[0], currSum= arr[0];

//     for(let i=1; i<arr.length;i++){
//         currSum = Math.max(arr[i], currSum + arr[i])
//         maxSum = Math.max(currSum, maxSum)
//     }

//     return maxSum
// }

// const arr1 = [-2,1,-3,4,-1,2,1,-5,4]
// console.log(maxSubArraySum(arr1))

// // 19. Find the First Non-Repeated Character in a String.
// function fNRC(str){
//     const frequency = new Array(256).fill(0)

//     //count occurence
//     for(let i =0; i<str.length; i++){
//          frequency[str.charCodeAt(i)]++;
//     }

//     // print frequency of each char
//     for(let i =0; i<str.length; i++){
//         console.log(str[i], frequency[str.charCodeAt(i)])
//     }

//     for(let i =0; i<str.length; i++){
//         if(frequency[str.charCodeAt(i)] === 1)
//             return str[i]
//     }

//     return null

// }
// const str = "swiss";
// console.log(fNRC(str))

// // find the missing number

// function missingNumber(arr,n){
//     let expectedSum =( n*(n+1))/2;
//     let actualSum =0

//     for(let i=0; i<arr.length;i++){
//         actualSum += arr[i]
//     }

//     return expectedSum - actualSum
// }

// const arr3= [1,2,4,5,6]
// const n=6
// console.log(missingNumber(arr3,n))

// fetching an api in js

// async function getUsers() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!response.ok) {
//       throw new Error("Request failed" + response.status);
//     }

//     const users = await response.json();
//     let output = "";

//     users.forEach(function (user) {
//       output += `
//         <div> 

//         <h3>${user.name}</h3>
//         <p>${user.username}</p>
//         <p>${user.email}</p>




//         </div>
//         `;

//       document.getElementById("users").innerHTML = output;
//     });
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// getUsers();


// find maximum number in a array

// function findMax(arr){
//   let max = arr[0];

//   for(let i=1; i<arr.length; i++){
//     if(arr[i]>max){
//       max = arr[i];
//     }
//   }

//   return max;


// }

// console.log(findMax([22,4,55,34,555,24]))


// missing number 

// function missNum(arr,n){
//   let expectedSum = n*(n+1)/2;
//   let actualSum =0;

//   for(let i=0; i<arr.length; i++){
//     actualSum += arr[i]
//   }

//   return expectedSum - actualSum;
// }

// console.log(missNum([1,2,4,5], 5))


// palindrom without reverse()

// function isPalindrome(str){
//   let reversed ="";

//   for(let i = str.length -1; i>=0; i--){
//     reversed += str[i];
//   }

//   return str === reversed;
// }

// console.log(isPalindrome("naman"))
// console.log(isPalindrome("papadon"))


// // reverse words in a string
// function reverseWords(str){
//  return  str.split(' ').reverse().join(' ')
// }

// console.log(reverseWords("my name is pratyush narayan"))

// // check plaindrome

// function checkPalindrome(str){
//  const reversed =  str.split("").reverse().join("");
//   return str === reversed
// }

// console.log(checkPalindrome("papadon"))
// console.log(checkPalindrome("racecar"))



// fibonacci

// function fibonacci(n){
//   let a=0;
//   let b=1;
//   let result =[];
  
//   for(let i=0; i<n; i++){
//     result.push(a)
//     let next = a+b;
//     a=b;
//     b=next;
//   }

//   return result;

// }

// console.log(fibonacci(5))


// remove duplicates

function removeDupe(arr){
  return [...new Set(arr)]
}

console.log(removeDupe([1,1,2,2,3,2,4,5,5,2,3]))

// without set
function removeDupe(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}




// reverse a string without using reverse()

function reverseString(str){
  let result=" ";

  for(let i=str.length-1; i>=0; i--){
    result += str[i]
  }

  return result
}
console.log(reverseString("adobe"))


// armstrong number

function isArmstrong(n){

  const digits = String(n).split("");
  const power = digits.length;

  let sum =0;

  for(let i=0; i<digits.length; i++){
    sum += Number(digits[i])** power;
  }

  return sum === n;

}

console.log(isArmstrong(153))


// promise in js

const fetchData = new Promise((resolve, reject)=>{
  const success = true;

  if(success){
    resolve("data fetched sucessfully")
  }
  else{
    reject("error fetching data")
  }


})

fetchData.then((data) => console.log(data)).catch((error)=> console.log(error))