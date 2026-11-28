// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N4 - Basic HTTP Server
// Date     : November 29, 2026
// Usage    : node server.js  (then open http://localhost:8000)
// ============================================================

// built-in http module, walang kailangang i-install
const http = require('http');

const PORT = 8000;

// iisang layout para sa lahat ng pages
function page(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 640px; margin: 40px auto; line-height: 1.6; }
    nav a { margin-right: 12px; }
  </style>
</head>
<body>
  <nav><a href="/">Home</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
  ${body}
</body>
</html>`;
}

// iba-ibang response depende sa URL
const routes = {
  '/': page('Home', `
    <h1>Welcome to my Node.js Server</h1>
    <p><strong>Name:</strong> John Patrick Mararac Comadre</p>
    <p><strong>Section:</strong> IV-BSIT A</p>
    <p>ELEC 3 - Node.js, Set 2, Activity N4</p>`),

  '/about': page('About', `
    <h1>About Me</h1>
    <p>I am John Patrick Mararac Comadre, a 4th year BSIT student from IV-BSIT A.
    I am learning Node.js and this page is served by my own HTTP server built
    with the built-in http module.</p>`),

  '/contact': page('Contact', `
    <h1>Contact</h1>
    <p>You can reach me through our class group chat or during our ELEC 3 class.</p>
    <p>GitHub: <a href="https://github.com/patcomadre">github.com/patcomadre</a></p>`),
};

// createServer - tatakbo ito sa bawat request
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const html = routes[req.url];

  if (html) {
    // nahanap yung page -> 200 OK
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else {
    // walang ganung page -> 404
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('404', `
      <h1>404 - Page not found</h1>
      <p>Sorry, "${req.url.replace(/[<>"&]/g, '')}" does not exist on this server.</p>`));
  }
});

// mag-log pag nag-start na yung server
server.listen(PORT, () => {
  console.log(`Server by John Patrick Mararac Comadre is running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server.');
});
