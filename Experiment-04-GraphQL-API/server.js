'use strict';

const express = require('express');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/express');

const PORT = Number(process.env.PORT) || 4000;

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    hello: String!
    course: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, branch: String!): Student!
  }
`);

function createApp() {
  let nextId = 4;
  const students = [
    { id: '1', name: 'Aarav Sharma', age: 20, branch: 'ELCE' },
    { id: '2', name: 'Diya Verma', age: 21, branch: 'ELCE' },
    { id: '3', name: 'Rohan Patel', age: 22, branch: 'CSE' },
  ];

  const rootValue = {
    hello: () => 'Hello from GraphQL API with Express!',
    course: () => 'FSD Workshop-I (25VA351)',
    students: () => students,
    student: ({ id }) => students.find((s) => s.id === String(id)) || null,
    addStudent: ({ name, age, branch }) => {
      const created = { id: String(nextId++), name, age, branch };
      students.push(created);
      return created;
    },
  };

  const app = express();

  app.get('/', (_req, res) => {
    res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>GraphQL API Explorer — Exp 04</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 780px; margin: 2rem auto; padding: 0 1rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #38bdf8; margin-bottom: 0.25rem; }
    textarea { width: 100%; height: 140px; background: #1e293b; color: #f8fafc; border: 1px solid #334155; border-radius: 8px; padding: 12px; font-family: Consolas, monospace; font-size: 14px; }
    button { margin-top: 10px; background: #0284c7; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; cursor: pointer; font-weight: 600; }
    button:hover { background: #0369a1; }
    pre { background: #020617; border: 1px solid #334155; border-radius: 8px; padding: 14px; overflow-x: auto; min-height: 80px; }
  </style>
</head>
<body>
  <h1>Experiment 04: GraphQL API with Express</h1>
  <p>Endpoint: <code>POST /graphql</code></p>
  <textarea id="query">{
  hello
  course
  students {
    id
    name
    age
    branch
  }
}</textarea>
  <br />
  <button id="run">Run Query</button>
  <h3>Response</h3>
  <pre id="output">Click "Run Query" to execute against /graphql</pre>
  <script>
    document.getElementById('run').addEventListener('click', async () => {
      const query = document.getElementById('query').value;
      const res = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const json = await res.json();
      document.getElementById('output').textContent = JSON.stringify(json, null, 2);
    });
  </script>
</body>
</html>`);
  });

  app.all('/graphql', createHandler({ schema, rootValue }));

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`GraphQL API running at http://127.0.0.1:${PORT}/graphql`);
    console.log(`Explorer UI running at http://127.0.0.1:${PORT}/`);
  });
}

module.exports = { createApp };
