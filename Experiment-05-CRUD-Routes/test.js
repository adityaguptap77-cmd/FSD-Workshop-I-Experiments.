'use strict';

const http = require('http');
const { createServer } = require('./server');

function request(port, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            }
          : {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, statusMessage: res.statusMessage, body: data });
        });
      }
    );
    req.on('error', reject);
    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

async function run() {
  const mode = (process.argv[2] || 'ALL').toUpperCase();
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const printResult = (title, res) => {
      console.log(`=== ${title} ===`);
      console.log(`Status: ${res.statusCode} ${res.statusMessage}`);
      console.log(res.body);
      console.log();
    };

    if (mode === 'ALL' || mode === 'GET') {
      const res = await request(port, 'GET', '/items');
      printResult('GET /items', res);
    }

    if (mode === 'ALL' || mode === 'POST') {
      const res = await request(port, 'POST', '/items', { name: 'Arduino Uno', category: 'Electronics' });
      printResult('POST /items  {"name":"Arduino Uno","category":"Electronics"}', res);
    }

    if (mode === 'ALL' || mode === 'PUT') {
      await request(port, 'POST', '/items', { name: 'Breadboard', category: 'Electronics' });
      const targetId = mode === 'ALL' ? 4 : 3;
      const res = await request(port, 'PUT', `/items/${targetId}`, {
        name: 'Solderless Breadboard (830pt)',
        category: 'Lab Kit',
      });
      printResult(`PUT /items/${targetId}`, res);
    }

    if (mode === 'ALL' || mode === 'DELETE') {
      const res = await request(port, 'DELETE', '/items/1');
      printResult('DELETE /items/1', res);
    }

    if (mode === 'ALL') {
      const res = await request(port, 'GET', '/items');
      printResult('GET /items (Final State)', res);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
