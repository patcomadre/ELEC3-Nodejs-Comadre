// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N1 - Project Setup and Package Management
// Date     : November 28, 2026
// ============================================================

// dayjs - regular dependency (npm install dayjs), pang-format ng date
const dayjs = require('dayjs');

const studentName = 'John Patrick Mararac Comadre';
const section = 'IV-BSIT A';

console.log('========================================');
console.log(`Hello! I am ${studentName} from ${section}.`);
console.log('This is my N1 Node.js project setup.');
console.log(`Today is ${dayjs().format('MMMM D, YYYY h:mm A')}`);
console.log(`Node.js version: ${process.version}`);
console.log('========================================');
