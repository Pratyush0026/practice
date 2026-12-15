// // without throttle

// window.addEventListener("scroll", function(){
//     console.log(window.scrollY)
// })

function throttle(fn, delay) {
  let lastCall =0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      fn.apply(this, args);
    }
  };
}

const handleScroll = throttle(function () {
  document.getElementById("scrollPosition").textContent =
    `scroll position: ${scrollY}`;
}, 500);

window.addEventListener("scroll", handleScroll)
