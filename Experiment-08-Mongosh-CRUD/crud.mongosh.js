use('studentDB');

db.students.deleteMany({});

print('--- 1. insertMany (5 students) ---');
printjson(
  db.students.insertMany([
    { name: 'Aarav Sharma', age: 19, branch: 'ELCE', rollNo: 'ELCE-01' },
    { name: 'Diya Verma', age: 21, branch: 'ELCE', rollNo: 'ELCE-02' },
    { name: 'Rohan Patel', age: 22, branch: 'CSE', rollNo: 'CSE-03' },
    { name: 'Sneha Nair', age: 20, branch: 'ELCE', rollNo: 'ELCE-04' },
    { name: 'Kabir Singh', age: 23, branch: 'IT', rollNo: 'IT-05' },
  ])
);

print('--- 2. find({ age: { $gt: 20 } }) ---');
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

print('--- 3. updateOne({ name: "Sneha Nair" }, { $set: { age: 21 } }) ---');
printjson(db.students.updateOne({ name: 'Sneha Nair' }, { $set: { age: 21 } }));

print('--- 4. deleteOne({ name: "Aarav Sharma" }) ---');
printjson(db.students.deleteOne({ name: 'Aarav Sharma' }));

print('--- 5. Remaining students ---');
printjson(db.students.find().toArray());
