'use strict';

require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const { createApp } = require('./server');
const Student = require('./models/Student');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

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
          ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
          : {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, statusMessage: res.statusMessage, json: JSON.parse(data) });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  const mode = (process.argv[2] || 'ALL').toUpperCase();
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  const app = createApp();
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  let createdId = null;

  try {
    const show = (label, res) => {
      console.log(`=== ${label} ===`);
      console.log(`Status: ${res.statusCode} ${res.statusMessage}`);
      console.log(JSON.stringify(res.json, null, 2));
      console.log();
    };

    if (mode === 'ALL' || mode === 'POST') {
      const res = await request(port, 'POST', '/students', {
        name: 'Vikram Mehta',
        rollNo: 'ELCE-99',
        age: 20,
        branch: 'ELCE',
        email: 'vikram@example.com',
      });
      createdId = res.json.data._id;
      show('POST /students', res);
      if (mode === 'POST' && createdId) {
        await Student.findByIdAndDelete(createdId);
      }
    }

    if (mode === 'ALL' || mode === 'GET') {
      const res = await request(port, 'GET', '/students');
      show('GET /students', res);
    }

    if (mode === 'ALL' || mode === 'PUT') {
      if (!createdId) {
        const temp = await Student.create({
          name: 'Vikram Mehta',
          rollNo: 'ELCE-99',
          age: 20,
          branch: 'ELCE',
          email: 'vikram@example.com',
        });
        createdId = String(temp._id);
      }
      const res = await request(port, 'PUT', `/students/${createdId}`, { age: 21, branch: 'ELCE-B' });
      show(`PUT /students/${createdId}`, res);
      if (mode === 'PUT') {
        await Student.findByIdAndDelete(createdId);
      }
    }

    if (mode === 'ALL' || mode === 'DELETE') {
      if (!createdId) {
        const temp = await Student.create({
          name: 'Temp Delete Student',
          rollNo: 'ELCE-100',
          age: 19,
          branch: 'ELCE',
        });
        createdId = String(temp._id);
      }
      const res = await request(port, 'DELETE', `/students/${createdId}`);
      show(`DELETE /students/${createdId}`, res);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.disconnect();
  }
}

run().catch((err) => {
  console.error('REST API test failed:', err.message);
  process.exitCode = 1;
});
