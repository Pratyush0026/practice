// // print individual elemnets of array


// function printArray(arr){
//     for( let i=0; i<arr.length; i++){
//         if(Array.isArray(arr[i])){
//             printArray(arr[i])    // recursively print nested array
//         }
//         else{
//             console.log(arr[i])
//         }
//     }
// }

// let arr = [1,[2,[3,4],5],6]
// printArray(arr)

// // reverse words in a js string
// function reverseWords(str){
//    return str.split(" ").reverse().join(" ")

// }

// str = "my name is pratyush narayan";
// const answer = reverseWords(str)
// console.log(answer)

// //palindrome
// function checkpalindrome(strNew){
//     const reversed = strNew.split("").reverse().join("")
//     return strNew === reversed;
// }

// console.log(checkpalindrome("racecar"))
// console.log(checkpalindrome("pratyush"))

//balanced parenthesis

// function isbalancedParentheses(str) {
//   let stack = [];
//   let pairs = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };

//   for (let char of str) {
//     if (["(", "{", "["].includes(char)) {
//       stack.push(char);
//     } else if (stack.pop() !== pairs[char]) {
//       return false;
//     }
//   }
//   return stack.length === 0;
// }

// const str1 = "[{()}]";
// const str2 = "[{()]";

// console.log(isbalancedParentheses(str2));

// remove duplicates from an array

// function removeDuplicates(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if(!result.includes(arr[i])){
//         result.push(arr[i]);
//     }
//   }
//   return result.sort();
// }

// let arr = [1,1,3,4,2,4,5,5,6,2,4,6,3]
// console.log(removeDuplicates(arr))

// Find the Largest Sum of Contiguous Subarray (Kadane’s Algorithm)
// function maxSubArraySum(arr){
//     let maxSum = arr[0], currentSum= arr[0];

//     for(let i=1; i<arr.length; i++){
//         currentSum = Math.max(arr[i], currentSum + arr[i]);
//         maxSum = Math.max(currentSum,maxSum);

//     }

//     return maxSum;
// }

// const arr = [-2,1,-3,4,-1,2,1,-5,4]
// console.log(maxSubArraySum(arr))

// // 19. Find the First Non-Repeated Character in a String.

// function fNRC(str) {
//   const frequency = new Array(256).fill(0);

//   // Count occurrences
//   for (let i = 0; i < str.length; i++) {
//     frequency[str.charCodeAt(i)]++;
//   }

//   // Print frequency
//   for (let i = 0; i < str.length; i++) {
//       console.log(str[i], frequency[str.charCodeAt(i)]);
//   }

//   for (let i = 0; i < str.length; i++) {
//     if (frequency[str.charCodeAt(i)] === 1) return str[i];
//   }
//   return null;
// }

// const str = "swiss";
// console.log(fNRC(str))



// find the missing number 

function missingNumber(arr,n){
    let expectedSum = (n*(n+1))/2;
    let actualSum =0;

    for( let i =0; i <arr.length; i++){
        actualSum += arr[i];
    }

    return expectedSum - actualSum;
}

const arr=[1,2,4,5,6];
const n=6;

console.log(missingNumber(arr,n))