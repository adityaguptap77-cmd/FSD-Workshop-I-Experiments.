# Experiment 09: REST API with Express & MongoDB

## Aim
Create a REST API using Express and MongoDB with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Endpoints
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/health` | Server & DB connection health check |
| `POST` | `/students` | Create a new student record (`201`) |
| `GET` | `/students` | List all student records (`200`) |
| `GET` | `/students/:id` | Fetch a student by MongoDB `_id` (`200` / `404`) |
| `PUT` | `/students/:id` | Update a student record (`200` / `404`) |
| `DELETE` | `/students/:id` | Delete a student record (`200` / `404`) |

## Steps to Run
```powershell
cd Experiment-09-REST-API
npm install
npm start

# Run automated CRUD test suite (or pass POST / GET / PUT / DELETE)
npm test
node test.js POST
node test.js GET
node test.js PUT
node test.js DELETE
```

## Result
Successfully built and verified a modular Express + Mongoose REST API connected to `studentDB.students` supporting full CRUD with validation and ObjectId error handling.  
Output evidence: [`POST`](../output/Experiment-09-POST.png), [`GET`](../output/Experiment-09-GET.png), [`PUT`](../output/Experiment-09-PUT.png), [`DELETE`](../output/Experiment-09-DELETE.png).
