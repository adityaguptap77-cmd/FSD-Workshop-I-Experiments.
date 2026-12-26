# Experiment 04: GraphQL API with Express

## Aim
Set up a basic GraphQL API using GraphQL with Express integration.

> **Compatibility Note:** `express-graphql` is archived/deprecated by the GraphQL Foundation and incompatible with newer `graphql` v16+ / Express setups. This experiment uses the official replacement **`graphql-http`** alongside **`express`** and **`graphql`**.

## Steps to Run
```powershell
cd Experiment-04-GraphQL-API
npm install

# Run server + built-in browser explorer at http://127.0.0.1:4000/
npm start

# Run automated query & mutation test script
npm test
```

## Schema Highlights
- **Queries:** `hello`, `course`, `students`, `student(id: ID!)`
- **Mutations:** `addStudent(name: String!, age: Int!, branch: String!)`

## Result
Successfully exposed a GraphQL endpoint (`POST /graphql`) integrated with Express and verified both queries and mutations returning structured JSON responses.  
Output evidence: [`../output/Experiment-04.png`](../output/Experiment-04.png).
