# Experiment 08: MongoDB CRUD on `studentDB.students`

## Aim
On `studentDB.students`, insert five student records, find students older than 20, update a student's age using `$set`, and delete one student.

## Steps to Run

### Option A: Using Node.js (`mongodb` driver)
```powershell
cd Experiment-08-Mongosh-CRUD
npm install
npm start
```

### Option B: Using `mongosh`
```powershell
mongosh --file Experiment-08-Mongosh-CRUD/crud.mongosh.js
```

## Result
Successfully inserted 5 students, queried students with `{ age: { $gt: 20 } }`, updated Sneha Nair's age from `20` to `21` using `$set`, deleted Aarav Sharma, and confirmed 4 remaining records in `studentDB.students`.  
Output evidence: [`../output/Experiment-08.png`](../output/Experiment-08.png).
