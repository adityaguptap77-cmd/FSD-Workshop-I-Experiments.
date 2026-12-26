'use strict';

const http = require('http');

const PORT = Number(process.env.PORT) || 3000;

function createServer() {
  return http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];

    res.setHeader('X-Powered-By', 'Node.js-HTTP');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method === 'GET' && urlPath === '/') {
      const body = 'Hello World';
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
      });
      res.end(body);
      return;
    }

    if (req.method === 'GET' && urlPath === '/status') {
      const payload = JSON.stringify({
        message: 'Hello World',
        status: 'ok',
        timestamp: new Date().toISOString(),
      });
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
      });
      res.end(payload);
      return;
    }

    const notFound = `404 Not Found: ${req.method} ${urlPath}`;
    res.writeHead(404, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Length': Buffer.byteLength(notFound),
    });
    res.end(notFound);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`HTTP server running at http://127.0.0.1:${PORT}/`);
  });
}

module.exports = { createServer };
