'use strict';

const http = require('http');
const { createApp } = require('./server');

function fetchPage(port, route) {
  return new Promise((resolve, reject) => {
    http
      .get({ hostname: '127.0.0.1', port, path: route }, (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          const titleMatch = body.match(/<title>(.*?)<\/title>/i);
          resolve({
            route,
            statusCode: res.statusCode,
            contentType: res.headers['content-type'],
            title: titleMatch ? titleMatch[1] : '(no title)',
          });
        });
      })
      .on('error', reject);
  });
}

async function run() {
  const app = createApp();
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  try {
    for (const route of ['/', '/about', '/contact', '/missing']) {
      const info = await fetchPage(port, route);
      console.log(`${info.route.padEnd(10)} -> HTTP ${info.statusCode} | ${info.contentType} | "${info.title}"`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
