# Experiment 07: MongoDB Setup (`studentDB` & `students`)

## Aim
Install MongoDB locally (or configure MongoDB Atlas) and create a database named `studentDB` with a collection named `students`.

## Steps to Run

### Option A: Using Node.js (`mongodb` driver)
```powershell
cd Experiment-07-MongoDB-Setup
npm install
npm start
```

### Option B: Using `mongosh`
```powershell
mongosh --file Experiment-07-MongoDB-Setup/setup.mongosh.js
```

### Option C: Using MongoDB Atlas
Copy `.env.example` to `.env` and set `MONGODB_URI` to your Atlas connection string and `DB_NAME=studentDB`.

## Result
Successfully connected to MongoDB, created the `studentDB` database and `students` collection, and verified both via `listDatabases` and `listCollections`.  
Output evidence: [`../output/Experiment-07.png`](../output/Experiment-07.png).
