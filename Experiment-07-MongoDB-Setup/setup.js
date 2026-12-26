'use strict';

require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = 'students';

async function main() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  console.log('==============================================================');
  console.log(' EXPERIMENT 07: MONGODB SETUP (studentDB.students)');
  console.log('==============================================================');
  console.log(`Connecting to: ${MONGODB_URI}`);

  try {
    await client.connect();

    const admin = client.db().admin();
    const buildInfo = await admin.command({ buildInfo: 1 });
    console.log(`Connected! MongoDB server version: ${buildInfo.version}`);

    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();
    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${COLLECTION_NAME}" in database "${DB_NAME}".`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists in database "${DB_NAME}".`);
    }

    const { databases } = await admin.listDatabases();
    const collections = await db.listCollections().toArray();

    console.log(`\nDatabases on server : [${databases.map((d) => d.name).join(', ')}]`);
    console.log(`Collections in ${DB_NAME}: [${collections.map((c) => c.name).join(', ')}]`);
  } finally {
    await client.close();
    console.log('\nConnection closed cleanly.');
  }
}

main().catch((err) => {
  console.error('MongoDB setup failed:', err.message);
  process.exitCode = 1;
});
