//1. Named Exports

exports.myAddFunction = function add(a, b) {
  return a + b;
};
exports.mySubFunction = function sub(a, b) {
  return a - b;
};
exports.myMulFunction = function mul(a, b) {
  return a * b;
};
exports.myDivFunction = function div(a, b) {
  return a / b;
};

//2. Default Exports

module.exports = function () {
    console.log("hey i am default")
};
