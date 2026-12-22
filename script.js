// Separate arithmetic calculation functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return null;
  }
  return a / b;
}

// DOM element references
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

function formatNumber(value) {
  return Number(value.toFixed(10));
}

function getInputs() {
  if (num1Input.value.trim() === "" || num2Input.value.trim() === "") {
    showResult("Please enter both numbers.", true);
    return null;
  }

  const a = parseFloat(num1Input.value);
  const b = parseFloat(num2Input.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    showResult("Please enter valid numbers.", true);
    return null;
  }
  return { a, b };
}

function showResult(message, isError = false) {
  resultBox.textContent = message;
  if (isError) {
    resultBox.classList.add("error");
  } else {
    resultBox.classList.remove("error");
  }
}

// Event listeners for each operation button
document.getElementById("btn-add").addEventListener("click", function () {
  const vals = getInputs();
  if (!vals) return;
  showResult("Result: " + formatNumber(add(vals.a, vals.b)));
});

document.getElementById("btn-sub").addEventListener("click", function () {
  const vals = getInputs();
  if (!vals) return;
  showResult("Result: " + formatNumber(subtract(vals.a, vals.b)));
});

document.getElementById("btn-mul").addEventListener("click", function () {
  const vals = getInputs();
  if (!vals) return;
  showResult("Result: " + formatNumber(multiply(vals.a, vals.b)));
});

document.getElementById("btn-div").addEventListener("click", function () {
  const vals = getInputs();
  if (!vals) return;
  const output = divide(vals.a, vals.b);
  if (output === null) {
    showResult("Error: Cannot divide by zero.", true);
  } else {
    showResult("Result: " + formatNumber(output));
  }
});
