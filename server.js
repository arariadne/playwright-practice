// Tiny practice app: static files plus one login endpoint. Demo data only.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = {
  '/': ['index.html', 'text/html'],
  '/app.js': ['app.js', 'text/javascript'],
};

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/login') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      let data = {};
      try { data = JSON.parse(body) || {}; } catch { /* treated as bad login */ }
      const ok = data.email === 'qa@example.com' && data.password === 'Passw0rd!';
      send(res, ok ? 200 : 401, 'application/json', JSON.stringify({ ok }));
    });
    return;
  }
  const file = files[req.url];
  if (!file) return send(res, 404, 'text/plain', 'Not found');
  send(res, 200, file[1], fs.readFileSync(path.join(__dirname, 'public', file[0])));
}).listen(3000, () => console.log('http://localhost:3000'));
