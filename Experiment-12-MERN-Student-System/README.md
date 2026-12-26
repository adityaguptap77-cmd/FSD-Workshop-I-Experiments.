# Experiment 12: MERN Student Management System (Dockerized & Render-Ready)

## Aim
Create a full-stack Student Management System using **React**, **Express**, and **MongoDB**, Dockerize it with a multi-stage `Dockerfile`, and configure it for deployment on **Render**.

## Architecture
- `backend/` — Express + Mongoose REST API (`/api/students`, `/api/health`) that also serves the built React app (`frontend/dist`) in production.
- `frontend/` — React + Vite dashboard with stats, search, branch filter, add/edit student form, and delete action.
- `Dockerfile` — Multi-stage production image (builds Vite frontend, installs backend prod deps, runs as non-root `node` user).
- `docker-compose.yml` — Runs the full MERN stack + `mongo:8` locally in Docker.
- `render.yaml` — Render Blueprint manifest for one-click Docker deployment.

## Steps to Run Locally

### 1. Development Mode (separate backend + Vite frontend)
```powershell
# Terminal 1 — Backend
cd Experiment-12-MERN-Student-System/backend
npm install
npm start

# Terminal 2 — Frontend
cd Experiment-12-MERN-Student-System/frontend
npm install
npm run dev
# Open http://localhost:5173
```

### 2. Production / Single-Server Mode
```powershell
cd Experiment-12-MERN-Student-System/frontend
npm install
npm run build

cd ../backend
npm install
npm start
# Open http://127.0.0.1:5000
```

### 3. Docker Mode
```powershell
cd Experiment-12-MERN-Student-System
docker compose up --build -d
# Open http://localhost:5000
```

### 4. Deploy on Render
1. Push `FSD-Workshop-I-Experiments` to GitHub.
2. On [Render](https://dashboard.render.com), choose **New → Blueprint** (or **New → Web Service → Docker** pointing to `Experiment-12-MERN-Student-System/Dockerfile`).
3. Set environment variable `MONGODB_URI` to your MongoDB Atlas connection string.
4. Deploy and verify `/api/health` returns `{ "status": "ok", "dbState": "connected" }`.

## Result
Successfully built a responsive MERN Student Management System supporting create, read, search, filter, update, and delete operations backed by MongoDB, packaged into a multi-stage Docker image, and configured for Render deployment via `render.yaml`.  
Output evidence: [`../output/Experiment-12.png`](../output/Experiment-12.png).
