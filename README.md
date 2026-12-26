# FSD Workshop-I Experiments (`25VA351`)

**Institution:** ABES Engineering College, Ghaziabad  
**Student Name:** Aditya Gupta  
**Roll No.:** `<2500320230003>`   
**Branch / Year:** B.Tech 2nd Year – ELCE  
**Course:** FSD Workshop-I (`25VA351`)

---

## Experiment Index

| Exp. No. | Title | Folder | CO / KL | Output Evidence |
| :---: | :--- | :--- | :---: | :--- |
| 01 | Custom EventEmitter (`greet`/`exit`), DOM-like events & Event Loop visualization | [Experiment-01-Event-Loop](./Experiment-01-Event-Loop) | CO1 / K2 | [`Experiment-01.png`](./output/Experiment-01.png) |
| 02 | File and directory CRUD operations using `fs` module | [Experiment-02-File-Handling](./Experiment-02-File-Handling) | CO2 / K3 | [`Experiment-02.png`](./output/Experiment-02.png) |
| 03 | Basic HTTP server using `http.createServer()` with headers and status codes | [Experiment-03-HTTP-Server](./Experiment-03-HTTP-Server) | CO3 / K3 | [`Experiment-03.png`](./output/Experiment-03.png) |
| 04 | GraphQL API with Express integration | [Experiment-04-GraphQL-API](./Experiment-04-GraphQL-API) | CO3 / K3 | [`Experiment-04.png`](./output/Experiment-04.png) |
| 05 | Node.js routes handling `GET`, `POST`, `PUT`, and `DELETE` | [Experiment-05-CRUD-Routes](./Experiment-05-CRUD-Routes) | CO3 / K3 | [`GET`](./output/Experiment-05-GET.png), [`POST`](./output/Experiment-05-POST.png), [`PUT`](./output/Experiment-05-PUT.png), [`DELETE`](./output/Experiment-05-DELETE.png) |
| 06 | Express.js server serving HTML files (`/`, `/about`, `/contact`) via `fs` | [Experiment-06-Express-HTML-Pages](./Experiment-06-Express-HTML-Pages) | CO3 / K3 | [`Home`](./output/Experiment-06-Home.png), [`About`](./output/Experiment-06-About.png), [`Contact`](./output/Experiment-06-Contact.png) |
| 07 | MongoDB setup: `studentDB` database and `students` collection | [Experiment-07-MongoDB-Setup](./Experiment-07-MongoDB-Setup) | CO4 / K3 | [`Experiment-07.png`](./output/Experiment-07.png) |
| 08 | MongoDB CRUD on `studentDB.students` (insert 5, find age > 20, `$set`, delete) | [Experiment-08-Mongosh-CRUD](./Experiment-08-Mongosh-CRUD) | CO4 / K3 | [`Experiment-08.png`](./output/Experiment-08.png) |
| 09 | Express + MongoDB REST API (`/students`, `/students/:id`) | [Experiment-09-REST-API](./Experiment-09-REST-API) | CO5 / K6 | [`POST`](./output/Experiment-09-POST.png), [`GET`](./output/Experiment-09-GET.png), [`PUT`](./output/Experiment-09-PUT.png), [`DELETE`](./output/Experiment-09-DELETE.png) |
| 10 | Git & GitHub repository setup with `README.md`, `.gitignore`, clean structure | [Experiment-10-Git-GitHub](./Experiment-10-Git-GitHub) | CO5 / K6 | [`Experiment-10.png`](./output/Experiment-10.png) |
| 11 | *(Value Added)* Dockerfile for Node.js & MongoDB app, image build & local run | [Experiment-11-Docker](./Experiment-11-Docker) | CO5 / K6 | [`Experiment-11.png`](./output/Experiment-11.png) |
| 12 | *(Value Added)* MERN Student Management System, Dockerized & Render-ready | [Experiment-12-MERN-Student-System](./Experiment-12-MERN-Student-System) | CO5 / K6 | [`Experiment-12.png`](./output/Experiment-12.png) |

---

## Repository Structure

```text
FSD-Workshop-I-Experiments/
|-- README.md
|-- .gitignore
|-- Experiment-01-Event-Loop/
|-- Experiment-02-File-Handling/
|-- Experiment-03-HTTP-Server/
|-- Experiment-04-GraphQL-API/
|-- Experiment-05-CRUD-Routes/
|-- Experiment-06-Express-HTML-Pages/
|-- Experiment-07-MongoDB-Setup/
|-- Experiment-08-Mongosh-CRUD/
|-- Experiment-09-REST-API/
|-- Experiment-10-Git-GitHub/
|-- Experiment-11-Docker/
|-- Experiment-12-MERN-Student-System/
`-- output/
```

## Prerequisites

- **Node.js** `>= 18` (verified on `v25.9.0`)
- **npm** `>= 9`
- **MongoDB** (local `mongodb://127.0.0.1:27017` or MongoDB Atlas) for Experiments 7–12
- **Docker** (Desktop/Engine) for Experiments 11–12
- **Git** for Experiment 10
