'use strict';

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema, 'students');

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    app: 'Experiment 11: Dockerized Node.js + MongoDB Service',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    endpoints: ['GET /health', 'GET /students', 'POST /students'],
  });
});

app.get('/health', (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'degraded',
    dbState: connected ? 'connected' : 'disconnected',
  });
});

app.get('/students', async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created', data: student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`Connected to MongoDB at ${MONGODB_URI}`);
  } catch (err) {
    console.warn(`Initial MongoDB connection failed: ${err.message}`);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dockerized Node.js server listening on http://0.0.0.0:${PORT}`);
  });
}

start();
