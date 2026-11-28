// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N2 - Modular Calculator (operations module)
// Date     : November 28, 2026
// ============================================================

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
  // mag-throw ng error pag 0, kasi Infinity lang lalabas kung hindi
  if (b === 0) {
    throw new Error('Cannot divide by zero.');
  }
  return a / b;
}

// kahit ilang numbers pwede, halimbawa average(10, 20, 30)
function average(...numbers) {
  const total = numbers.reduce((sum, n) => sum + n, 0);
  return total / numbers.length;
}

// in-export para magamit sa index.js gamit require()
module.exports = { add, subtract, multiply, divide, average };
