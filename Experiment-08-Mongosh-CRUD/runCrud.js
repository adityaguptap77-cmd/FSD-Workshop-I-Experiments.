'use strict';

require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';

async function main() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  console.log('==============================================================');
  console.log(' EXPERIMENT 08: MONGODB CRUD ON studentDB.students');
  console.log('==============================================================');

  try {
    await client.connect();
    const students = client.db(DB_NAME).collection('students');

    await students.deleteMany({});

    const insertResult = await students.insertMany([
      { name: 'Aarav Sharma', age: 19, branch: 'ELCE', rollNo: 'ELCE-01' },
      { name: 'Diya Verma', age: 21, branch: 'ELCE', rollNo: 'ELCE-02' },
      { name: 'Rohan Patel', age: 22, branch: 'CSE', rollNo: 'CSE-03' },
      { name: 'Sneha Nair', age: 20, branch: 'ELCE', rollNo: 'ELCE-04' },
      { name: 'Kabir Singh', age: 23, branch: 'IT', rollNo: 'IT-05' },
    ]);
    console.log(`\n1. insertMany(): Inserted ${insertResult.insertedCount} student records.`);

    const olderThan20 = await students.find({ age: { $gt: 20 } }, { projection: { _id: 0 } }).toArray();
    console.log('\n2. find({ age: { $gt: 20 } }):');
    console.log(JSON.stringify(olderThan20, null, 2));

    const updateResult = await students.updateOne({ name: 'Sneha Nair' }, { $set: { age: 21 } });
    console.log(
      `\n3. updateOne({ name: "Sneha Nair" }, { $set: { age: 21 } }): matched=${updateResult.matchedCount}, modified=${updateResult.modifiedCount}`
    );

    const deleteResult = await students.deleteOne({ name: 'Aarav Sharma' });
    console.log(`\n4. deleteOne({ name: "Aarav Sharma" }): deleted=${deleteResult.deletedCount}`);

    const remaining = await students.find({}, { projection: { _id: 0 } }).toArray();
    console.log(`\n5. Final studentDB.students (${remaining.length} records):`);
    console.log(JSON.stringify(remaining, null, 2));
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('CRUD script failed:', err.message);
  process.exitCode = 1;
});
