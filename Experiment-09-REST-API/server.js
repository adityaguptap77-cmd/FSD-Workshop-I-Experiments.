'use strict';

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/students');

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    });
  });

  app.use('/students', studentRoutes);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  return app;
}

async function startServer() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to MongoDB: ${MONGODB_URI}`);

  const app = createApp();
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`REST API listening at http://127.0.0.1:${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
