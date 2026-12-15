function debounce(fun, delay) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      fun(...args);
    }, delay);
  };
}


const search = debounce(()=>{
    console.log("searching...")
},1000)

console.log("typing...")
search()