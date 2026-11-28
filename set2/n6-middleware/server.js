// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N6 - Middleware and API Testing (copied from N5 and extended)
// Date     : November 29, 2026
// Usage    : node server.js  (API at http://localhost:3000/api/students)
// ============================================================

const http = require('http');
const { logger, jsonHeader, runMiddleware } = require('./middleware');

const PORT = 3000;

// ang mga middleware, ito ang pagkakasunod ng takbo nila
const middlewares = [logger, jsonHeader];

let students = [
  { id: 1, name: 'John Patrick Comadre', course: 'BSIT', year: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSIT', year: 4 },
  { id: 3, name: 'Juan Cruz', course: 'BSCS', year: 3 },
];
let nextId = 4;

// wala nang Content-Type dito - si jsonHeader middleware na ang nag-set
function send(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error('Invalid JSON body'));
      }
    });
  });
}

function validateStudent(data, requireAll) {
  const fields = ['name', 'course', 'year'];
  if (requireAll) {
    const missing = fields.filter((f) => data[f] === undefined || data[f] === '');
    if (missing.length) return `Missing field(s): ${missing.join(', ')}`;
  }
  if (data.year !== undefined && (!Number.isInteger(data.year) || data.year < 1 || data.year > 5)) {
    return 'year must be a whole number from 1 to 5';
  }
  return null;
}

// ROUTE HANDLER - tatakbo lang pagkatapos ng lahat ng middleware
async function handleRoutes(req, res) {
  const parts = req.url.split('?')[0].split('/').filter(Boolean);
  const isStudentsRoute = parts[0] === 'api' && parts[1] === 'students';
  const id = parts[2] !== undefined ? Number(parts[2]) : null;

  if (!isStudentsRoute || parts.length > 3) {
    return send(res, 404, { message: 'Route not found' });
  }
  if (parts[2] !== undefined && !Number.isInteger(id)) {
    return send(res, 400, { message: 'id must be a number' });
  }

  try {
    if (req.method === 'GET' && id === null) {
      return send(res, 200, students);
    }

    if (req.method === 'GET') {
      const student = students.find((s) => s.id === id);
      if (!student) return send(res, 404, { message: `Student with id ${id} not found` });
      return send(res, 200, student);
    }

    if (req.method === 'POST' && id === null) {
      const data = await readBody(req);
      const error = validateStudent(data, true);
      if (error) return send(res, 400, { message: error });
      const newStudent = { id: nextId++, name: data.name, course: data.course, year: data.year };
      students.push(newStudent);
      return send(res, 201, newStudent);
    }

    if (req.method === 'PUT' && id !== null) {
      const student = students.find((s) => s.id === id);
      if (!student) return send(res, 404, { message: `Student with id ${id} not found` });
      const data = await readBody(req);
      const error = validateStudent(data, false);
      if (error) return send(res, 400, { message: error });
      if (data.name !== undefined) student.name = data.name;
      if (data.course !== undefined) student.course = data.course;
      if (data.year !== undefined) student.year = data.year;
      return send(res, 200, student);
    }

    if (req.method === 'DELETE' && id !== null) {
      const student = students.find((s) => s.id === id);
      if (!student) return send(res, 404, { message: `Student with id ${id} not found` });
      students = students.filter((s) => s.id !== id);
      return send(res, 200, { message: `Student with id ${id} deleted`, student });
    }

    return send(res, 405, { message: `Method ${req.method} not allowed on this route` });
  } catch (error) {
    return send(res, 400, { message: error.message });
  }
}

// bawat request: logger -> jsonHeader -> handleRoutes
const server = http.createServer((req, res) => {
  runMiddleware(middlewares, req, res, handleRoutes);
});

server.listen(PORT, () => {
  console.log(`Students API with middleware by John Patrick Mararac Comadre`);
  console.log(`Running at http://localhost:${PORT}/api/students`);
});
