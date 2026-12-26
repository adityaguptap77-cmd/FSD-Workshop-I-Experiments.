'use strict';

const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const PORT = Number(process.env.PORT) || 3006;
const PAGES_DIR = path.join(__dirname, 'pages');

async function serveHtmlFile(res, filename, statusCode = 200) {
  const filePath = path.join(PAGES_DIR, filename);
  const html = await fs.readFile(filePath, 'utf8');
  res.status(statusCode).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
}

function createApp() {
  const app = express();

  app.get('/', async (_req, res, next) => {
    try {
      await serveHtmlFile(res, 'index.html', 200);
    } catch (err) {
      next(err);
    }
  });

  app.get('/about', async (_req, res, next) => {
    try {
      await serveHtmlFile(res, 'about.html', 200);
    } catch (err) {
      next(err);
    }
  });

  app.get('/contact', async (_req, res, next) => {
    try {
      await serveHtmlFile(res, 'contact.html', 200);
    } catch (err) {
      next(err);
    }
  });

  app.use(async (_req, res, next) => {
    try {
      await serveHtmlFile(res, '404.html', 404);
    } catch (err) {
      next(err);
    }
  });

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).send('Internal Server Error');
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Express HTML server running at http://127.0.0.1:${PORT}/`);
  });
}

module.exports = { createApp };
