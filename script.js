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

let a = "";
let b = "";
let enteringB = false;
let operator;

function operate(a, b, operator) {
  const na = Number(a);
  const nb = Number(b);

  if (!operator) return;

  console.log(na, nb, operator);

  if (operator === "+") {
    const result = Math.round((na + nb) * 100) / 100;
    screen.textContent = result;
    return result;
  } else if (operator === "-") {
    const result = Math.round((na - nb) * 100) / 100;
    screen.textContent = result;
    return result;
  } else if (operator === "*") {
    const result = Math.round(na * nb * 100) / 100;
    screen.textContent = result;
    return result;
  } else if (operator === "/") {
    if (nb === 0) {
      screen.textContent = "Nope. No. And definitely not!";
      return;
    }
    const result = Math.round((na / nb) * 100) / 100;
    screen.textContent = result;
    return result;
  } else {
    // defensive: unknown operator
    return;
  }
}

const numbers = document.querySelectorAll(".number");
const screen = document.querySelector(".screen");
const operators = document.querySelectorAll(".operand");
const equals = document.querySelector(".equals");
const clear = document.querySelector(".clear");
const decimal = document.querySelector(".decimal");

clear.addEventListener("click", () => {
  screen.textContent = "0";
  a = "";
  b = "";
  operator = "";
  enteringB = false;
});

document.addEventListener("keydown", (e) => {
  if (
    e.key == "1" ||
    e.key == "2" ||
    e.key == "3" ||
    e.key == "4" ||
    e.key == "5" ||
    e.key == "6" ||
    e.key == "7" ||
    e.key == "8" ||
    e.key == "9" ||
    e.key == "0"
  ) {
    screenNum({ target: { textContent: e.key } });
  } else if (e.key == "+" || e.key == "-" || e.key == "*" || e.key == "/") {
    operatorFunc({ target: { textContent: e.key } });
  } else if (e.key == "Enter") {
    const result = operate(Number(a), Number(b), operator);
    if (result !== undefined) {
      a = result.toString();
      screen.textContent = a;
    }
    b = "";
    operator = "";
    enteringB = false;
  } else if (e.key == ".") {
    addDecimal();
  } else if (e.key == "Backspace") {
    if (!enteringB || b === "") {
      a = a.slice(0, -1);
      screen.textContent = a || "0";
    } else {
      b = b.slice(0, -1);
      screen.textContent = b || "0";
    }
  }
});

numbers.forEach((btn) => {
  btn.addEventListener("click", screenNum);
});
operators.forEach((btn) => {
  btn.addEventListener("click", operatorFunc);
});

equals.addEventListener("click", () => {
  const result = operate(Number(a), Number(b), operator);
  if (result !== undefined) {
    a = result.toString();
    screen.textContent = a;
  }
  b = "";
  operator = "";
  enteringB = false;
});

decimal.addEventListener("click", addDecimal);

function screenNum(e) {
  const digit = e.target.textContent;
  if (operator && !enteringB) {
    enteringB = true;
    b = digit;
    screen.textContent = b;
    return;
  }
  if (!enteringB) {
    a += digit;
    screen.textContent = a;
  } else {
    b += digit;
    screen.textContent = b;
  }
}

function addDecimal() {
  if (operator && !enteringB) {
    enteringB = true;
    b = "0.";
    screen.textContent = b;
    return;
  }

  if (!enteringB) {
    if (a.includes(".")) return;
    a = a === "" ? "0." : a + ".";
    screen.textContent = a;
    return;
  } else {
    if (b.includes(".")) return;
    b = b === "" ? "0." : b + ".";
    screen.textContent = b;
  }
}

function operatorFunc(e) {
  let newOperator = e.target.textContent;
  if (a === "") return;
  if (operator && !enteringB && b === "") {
    operator = newOperator;
    return;
  }

  if (a !== "" && b !== "") {
    a = operate(Number(a), Number(b), operator).toString();
    b = "";
  }

  operator = newOperator;
  enteringB = false;
  screen.textContent = a;
}
