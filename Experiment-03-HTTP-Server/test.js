'use strict';

const http = require('http');
const { createServer } = require('./server');

function sendGet(port, path) {
  return new Promise((resolve, reject) => {
    http
      .get({ hostname: '127.0.0.1', port, path }, (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, statusMessage: res.statusMessage, headers: res.headers, body });
        });
      })
      .on('error', reject);
  });
}

async function run() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  console.log('==============================================================');
  console.log(' EXPERIMENT 03: BASIC HTTP SERVER (http.createServer)');
  console.log('==============================================================');
  console.log(`Server listening on http://127.0.0.1:${port}/`);

  try {
    for (const path of ['/', '/status', '/unknown']) {
      const response = await sendGet(port, path);
      console.log(`\n-> GET ${path}`);
      console.log(`   Status : ${response.statusCode} ${response.statusMessage}`);
      console.log(`   Headers: Content-Type="${response.headers['content-type']}", Content-Length=${response.headers['content-length']}, X-Powered-By="${response.headers['x-powered-by']}"`);
      console.log(`   Body   : ${response.body}`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
    console.log('\nServer closed cleanly.');
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
