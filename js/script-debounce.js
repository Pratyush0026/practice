// for the below code snippet the api call will go for each letter typed

// const searchInput = document.getElementById("searchInput")
// searchInput.addEventListener("input", function(event){
//     console.log(event.target.value)
// })

// debouncing

// Get the input element
const searchInput = document.getElementById("searchInput");

// Debounce function
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

// Function that we want to delay
function search(value) {
  console.log("API Call...", value);
}

// Create debounced version
const debouncedSearch = debounce(search, 500);

// Listen for typing
searchInput.addEventListener("input", function (event) {
  debouncedSearch(event.target.value);
});

