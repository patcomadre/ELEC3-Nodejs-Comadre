// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N5 - REST-style API (students)
// Date     : November 29, 2026
// Usage    : node server.js  (API at http://localhost:3000/api/students)
// ============================================================

const http = require('http');

const PORT = 3000;

// data - naka-array lang, walang database
let students = [
  { id: 1, name: 'John Patrick Comadre', course: 'BSIT', year: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSIT', year: 4 },
  { id: 3, name: 'Juan Cruz', course: 'BSCS', year: 3 },
];
let nextId = 4;

// helper - laging JSON ang sagot, may tamang status code
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
}

// helper - binabasa ang body ng POST/PUT (dumadating ng pa-chunk)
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

// check kung kumpleto ang fields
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

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);

  // hinahati ang URL: /api/students/2 -> ['api', 'students', '2']
  const parts = req.url.split('?')[0].split('/').filter(Boolean);
  const isStudentsRoute = parts[0] === 'api' && parts[1] === 'students';
  const id = parts[2] !== undefined ? Number(parts[2]) : null;

  if (!isStudentsRoute || parts.length > 3) {
    return sendJson(res, 404, { message: 'Route not found' });
  }
  if (parts[2] !== undefined && !Number.isInteger(id)) {
    return sendJson(res, 400, { message: 'id must be a number' });
  }

  try {
    // GET /api/students - lahat
    if (req.method === 'GET' && id === null) {
      return sendJson(res, 200, students);
    }

    // GET /api/students/:id - isa lang
    if (req.method === 'GET') {
      const student = students.find((s) => s.id === id);
      if (!student) return sendJson(res, 404, { message: `Student with id ${id} not found` });
      return sendJson(res, 200, student);
    }

    // POST /api/students - bagong student
    if (req.method === 'POST' && id === null) {
      const data = await readBody(req);
      const error = validateStudent(data, true);
      if (error) return sendJson(res, 400, { message: error });
      const newStudent = { id: nextId++, name: data.name, course: data.course, year: data.year };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    }

    // PUT /api/students/:id - update
    if (req.method === 'PUT' && id !== null) {
      const student = students.find((s) => s.id === id);
      if (!student) return sendJson(res, 404, { message: `Student with id ${id} not found` });
      const data = await readBody(req);
      const error = validateStudent(data, false);
      if (error) return sendJson(res, 400, { message: error });
      if (data.name !== undefined) student.name = data.name;
      if (data.course !== undefined) student.course = data.course;
      if (data.year !== undefined) student.year = data.year;
      return sendJson(res, 200, student);
    }

    // DELETE /api/students/:id - burahin
    if (req.method === 'DELETE' && id !== null) {
      const student = students.find((s) => s.id === id);
      if (!student) return sendJson(res, 404, { message: `Student with id ${id} not found` });
      students = students.filter((s) => s.id !== id);
      return sendJson(res, 200, { message: `Student with id ${id} deleted`, student });
    }

    // ibang method na hindi supported
    return sendJson(res, 405, { message: `Method ${req.method} not allowed on this route` });
  } catch (error) {
    // dito napupunta ang invalid JSON body
    return sendJson(res, 400, { message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Students API by John Patrick Mararac Comadre running at http://localhost:${PORT}/api/students`);
});
