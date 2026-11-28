// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N2 - Modular Calculator (main program)
// Date     : November 28, 2026
// Usage    : node index.js <operation> <number1> <number2> [more numbers for average]
// Example  : node index.js add 12 8
// ============================================================

// custom modules ko
const operations = require('./operations');
const { formatResult, formatError } = require('./formatter');

// built-in modules
const os = require('os');
const path = require('path');

console.log(`Calculator by John Patrick Mararac Comadre | user: ${os.userInfo().username} | ${os.platform()}`);

// process.argv = [node, index.js, operation, num1, num2, ...]
// kaya slice(2) para makuha lang yung tinype ng user
const [operation, ...rawNumbers] = process.argv.slice(2);
const scriptName = path.basename(__filename);

function showUsage() {
  console.log(`Usage: node ${scriptName} <add|subtract|multiply|divide|average> <num1> <num2> ...`);
}

function run() {
  if (!operation) {
    console.log(formatError('No operation given.'));
    showUsage();
    return;
  }

  const op = operation.toLowerCase();

  // pag wala sa operations.js, unknown operation
  if (typeof operations[op] !== 'function') {
    console.log(formatError(`Unknown operation "${operation}".`));
    showUsage();
    return;
  }

  // string pa yung galing sa command line kaya kino-convert sa number
  const numbers = rawNumbers.map(Number);
  if (numbers.length === 0 || numbers.some(Number.isNaN)) {
    console.log(formatError('Please provide valid numbers.'));
    showUsage();
    return;
  }

  // dalawang number lang dapat except sa average
  if (op !== 'average' && numbers.length !== 2) {
    console.log(formatError(`"${op}" needs exactly 2 numbers.`));
    return;
  }

  try {
    const result = operations[op](...numbers);
    console.log(formatResult(op, numbers, result));
  } catch (error) {
    // dito sasaluhin yung divide by zero galing operations.js
    console.log(formatError(error.message));
  }
}

run();
