'use strict';

const http = require('http');
const { createApp } = require('./server');

function graphqlRequest(port, query) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ query });
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: '/graphql',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data) });
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function run() {
  const app = createApp();
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  console.log('==============================================================');
  console.log(' EXPERIMENT 04: GRAPHQL API WITH EXPRESS (graphql-http)');
  console.log('==============================================================');
  console.log(`Endpoint: http://127.0.0.1:${port}/graphql`);

  try {
    console.log('\n-> Query 1: hello, course & students');
    const q1 = await graphqlRequest(
      port,
      '{ hello course students { id name age branch } }'
    );
    console.log(`Status: ${q1.statusCode}`);
    console.log(JSON.stringify(q1.body, null, 2));

    console.log('\n-> Mutation: addStudent(name: "Sneha Nair", age: 20, branch: "ELCE")');
    const m1 = await graphqlRequest(
      port,
      'mutation { addStudent(name: "Sneha Nair", age: 20, branch: "ELCE") { id name age branch } }'
    );
    console.log(`Status: ${m1.statusCode}`);
    console.log(JSON.stringify(m1.body, null, 2));

    console.log('\n-> Query 2: student(id: "4")');
    const q2 = await graphqlRequest(port, '{ student(id: "4") { id name age branch } }');
    console.log(`Status: ${q2.statusCode}`);
    console.log(JSON.stringify(q2.body, null, 2));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
