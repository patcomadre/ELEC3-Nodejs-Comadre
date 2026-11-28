// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N6 - Middleware functions
// Date     : November 29, 2026
// ============================================================

// MIDDLEWARE 1 - logger
// nilo-log ang method, URL, at date/time ng bawat request
function logger(req, res, next) {
  const timestamp = new Date().toLocaleString('en-PH', { hour12: true });
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // ituloy sa susunod na middleware / route handler
}

// MIDDLEWARE 2 - JSON header
// sine-set ang Content-Type para hindi na ulit-ulitin sa bawat route
function jsonHeader(req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
}

// pinapatakbo ang mga middleware isa-isa, tapos ang route handler sa dulo
function runMiddleware(middlewares, req, res, finalHandler) {
  let index = 0;

  function next() {
    if (index < middlewares.length) {
      const current = middlewares[index];
      index++;
      current(req, res, next);
    } else {
      finalHandler(req, res);
    }
  }

  next();
}

module.exports = { logger, jsonHeader, runMiddleware };
