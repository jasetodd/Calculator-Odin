// create functions for:
// add,
function add(a, b) {
  return a + b;
}
// subtract
function subtract(a, b) {
  return a - b;
}

// multiply
function multiply(a, b) {
  return a * b;
}
// divide
function divide(a, b) {
  return a / b;
}

let a;
let b;
let operator;

function operate(a, b, operator) {
  if (operator === "+") {
    add(a, b);
  } else if (operator === "-") {
    subtract(a, b);
  } else if (operator === "*") {
    multiply(a, b);
  } else if (operator === "/") {
    divide(a, b);
  } else alert("HPDYPYNITGOF");
}
