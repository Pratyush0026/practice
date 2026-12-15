// #1 Implement debounce

//#2 implement throttle

// #3 faltten nested array

// function flattenNew(arr, result = []) {
//   for (let i = 0; i < arr.length; i++) {
//     if (Array.isArray(arr[i])) {
//       flattenNew(arr[i], result);
//     } else {
//       result.push(arr[i]);
//     }
//   }

//   return result
// }

// const arr = [1, [2, [3, 4]], 5];
// console.log(flattenNew(arr))


// count frequency

function freqCounter(arr) {
  const frequency = {};

  for (let i = 0; i < arr.length; i++) {
    if (frequency[arr[i]]) {
      frequency[arr[i]]++;
    } else {
      frequency[arr[i]] = 1;
    }
  }

  return frequency;
}

const arr = ["a", "b", "a", "c", "b", "a"];
console.log(freqCounter(arr));

function freqCounterNew(arr) {
  return arr.reduce((freq, item) => {
    freq[item] = (freq[item] || 0) + 1;
    return freq;
  }, {});
}
console.log(freqCounterNew(["a", "b", "a", "c", "b", "a"]));


