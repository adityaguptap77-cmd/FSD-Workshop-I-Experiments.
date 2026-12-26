'use strict';

const http = require('http');

const PORT = Number(process.env.PORT) || 3005;

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function createServer() {
  let nextId = 3;
  const items = [
    { id: 1, name: 'Notebook', category: 'Stationery' },
    { id: 2, name: 'Lab Manual', category: 'Academic' },
  ];

  return http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    const idMatch = urlPath.match(/^\/items\/(\d+)$/);

    try {

      if (req.method === 'GET' && urlPath === '/') {
        sendJson(res, 200, {
          message: 'Node.js CRUD Routes Server',
          routes: ['GET /items', 'GET /items/:id', 'POST /items', 'PUT /items/:id', 'DELETE /items/:id'],
        });
        return;
      }

      if (req.method === 'GET' && urlPath === '/items') {
        sendJson(res, 200, { count: items.length, data: items });
        return;
      }

      if (req.method === 'GET' && idMatch) {
        const id = Number(idMatch[1]);
        const item = items.find((entry) => entry.id === id);
        if (!item) {
          sendJson(res, 404, { error: `Item with id=${id} not found` });
          return;
        }
        sendJson(res, 200, { data: item });
        return;
      }

      if (req.method === 'POST' && urlPath === '/items') {
        const body = await parseJsonBody(req);
        if (!body.name || typeof body.name !== 'string') {
          sendJson(res, 400, { error: '"name" (string) is required' });
          return;
        }
        const created = {
          id: nextId++,
          name: body.name.trim(),
          category: typeof body.category === 'string' && body.category.trim() ? body.category.trim() : 'General',
        };
        items.push(created);
        sendJson(res, 201, { message: 'Item created', data: created });
        return;
      }

      if (req.method === 'PUT' && idMatch) {
        const id = Number(idMatch[1]);
        const item = items.find((entry) => entry.id === id);
        if (!item) {
          sendJson(res, 404, { error: `Item with id=${id} not found` });
          return;
        }
        const body = await parseJsonBody(req);
        if (body.name !== undefined) {
          if (typeof body.name !== 'string' || !body.name.trim()) {
            sendJson(res, 400, { error: '"name" must be a non-empty string' });
            return;
          }
          item.name = body.name.trim();
        }
        if (body.category !== undefined) {
          if (typeof body.category !== 'string' || !body.category.trim()) {
            sendJson(res, 400, { error: '"category" must be a non-empty string' });
            return;
          }
          item.category = body.category.trim();
        }
        sendJson(res, 200, { message: 'Item updated', data: item });
        return;
      }

      if (req.method === 'DELETE' && idMatch) {
        const id = Number(idMatch[1]);
        const index = items.findIndex((entry) => entry.id === id);
        if (index === -1) {
          sendJson(res, 404, { error: `Item with id=${id} not found` });
          return;
        }
        const [deleted] = items.splice(index, 1);
        sendJson(res, 200, { message: 'Item deleted', data: deleted });
        return;
      }

      sendJson(res, 404, { error: `Route not found: ${req.method} ${urlPath}` });
    } catch (err) {
      sendJson(res, 400, { error: err.message });
    }
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`CRUD server listening at http://127.0.0.1:${PORT}/`);
  });
}

module.exports = { createServer };
