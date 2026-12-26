# Experiment 11: Dockerize a Node.js & MongoDB Application

## Aim
Write a `Dockerfile` for a Node.js and MongoDB application, build a Docker image, and run the application locally.

## Files
- `Dockerfile` — Builds a production `node:22-alpine` image running as non-root `node` user with a `/health` check.
- `docker-compose.yml` — Runs both the Node.js app and `mongo:8` container with persistent storage and health-checked startup ordering.
- `.dockerignore` — Excludes `node_modules`, `.env`, and unnecessary files from build context.
- `server.js` — Express + Mongoose API connecting via `MONGODB_URI`.

## Steps to Run

### Option A: Using Docker Compose (recommended)
```powershell
cd Experiment-11-Docker
docker compose up --build -d
docker ps
curl http://127.0.0.1:3000/health
curl http://127.0.0.1:3000/students
docker compose down
```

### Option B: Build & run image directly
```powershell
cd Experiment-11-Docker
docker build -t fsd-exp11-node-mongo:latest .
docker network create fsd-net
docker run -d --name exp11-mongo --network fsd-net mongo:8
docker run -d --name exp11-app --network fsd-net -p 3000:3000 -e MONGODB_URI=mongodb://exp11-mongo:27017/studentDB fsd-exp11-node-mongo:latest
```

## Result
Successfully authored a production `Dockerfile`, built the Docker image (`fsd-exp11-node-mongo:latest`), and verified the containerized Node.js + MongoDB app locally.  
Output evidence: [`../output/Experiment-11.png`](../output/Experiment-11.png).
