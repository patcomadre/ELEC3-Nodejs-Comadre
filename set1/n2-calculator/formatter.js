// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N2 - Modular Calculator (formatter module)
// Date     : November 28, 2026
// ============================================================

const SYMBOLS = {
  add: '+',
  subtract: '-',
  multiply: '×',
  divide: '÷',
};

// hanggang 4 decimal places lang, tinatanggal yung sobrang zero
function cleanNumber(value) {
  return Number(value.toFixed(4)).toString();
}

// ginagawang ganito yung output: "12 + 8 = 20"
function formatResult(operation, numbers, result) {
  if (operation === 'average') {
    return `average(${numbers.join(', ')}) = ${cleanNumber(result)}`;
  }
  const symbol = SYMBOLS[operation];
  return `${numbers[0]} ${symbol} ${numbers[1]} = ${cleanNumber(result)}`;
}

function formatError(message) {
  return `ERROR: ${message}`;
}

module.exports = { formatResult, formatError };
