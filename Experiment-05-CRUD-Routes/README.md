# Experiment 05: Node.js CRUD Routes (`GET`, `POST`, `PUT`, `DELETE`)

## Aim
Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js.

## Routes
| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/items` | List all items |
| `GET` | `/items/:id` | Get a single item by ID |
| `POST` | `/items` | Create a new item (`201 Created`) |
| `PUT` | `/items/:id` | Update an existing item (`200 OK`) |
| `DELETE` | `/items/:id` | Delete an item by ID (`200 OK`) |

## Steps to Run
```powershell
cd Experiment-05-CRUD-Routes

# Start server
npm start

# Run automated verification for all 4 HTTP methods (or pass GET/POST/PUT/DELETE)
npm test
node test.js GET
node test.js POST
node test.js PUT
node test.js DELETE
```

## Result
Successfully implemented and verified all four HTTP CRUD methods (`GET`, `POST`, `PUT`, `DELETE`) in pure Node.js using the built-in `http` module with JSON request parsing and proper status codes.  
Output evidence: [`GET`](../output/Experiment-05-GET.png), [`POST`](../output/Experiment-05-POST.png), [`PUT`](../output/Experiment-05-PUT.png), [`DELETE`](../output/Experiment-05-DELETE.png).
