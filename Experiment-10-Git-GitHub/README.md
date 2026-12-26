# Experiment 10: Push Express & MongoDB Project to GitHub

## Aim
Push the MongoDB and Express project (`Experiment-09-REST-API/` within `FSD-Workshop-I-Experiments`) to GitHub with a proper `README.md`, `.gitignore`, and clean folder structure.

## Repository Checklist
- Repository name: **`FSD-Workshop-I-Experiments`**
- Root `README.md`: includes student name, roll number placeholder, branch (`B.Tech 2nd Year – ELCE`), and full experiment index.
- Root `.gitignore`: excludes `node_modules/`, `.env`, build artifacts (`dist/`, `build/`), logs, and OS/editor files.
- Clean structure:
  - `Experiment-09-REST-API/` contains modular `server.js`, `models/Student.js`, `routes/students.js`, `package.json`, `.env.example`, and `README.md`.
  - No secrets (`.env`) or `node_modules/` committed.

## Steps to Push to GitHub
```powershell
# 1. Initialize repository (done)
git init
git branch -M main

# 2. Verify ignored files are excluded
git status

# 3. Stage and commit
git add .
git commit -m "Complete FSD Workshop-I experiments (01-12) with documentation and outputs"

# 4. Create an empty repository named "FSD-Workshop-I-Experiments" on GitHub, then push:
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/FSD-Workshop-I-Experiments.git
git push -u origin main
```

Or run the helper script:
```powershell
.\Experiment-10-Git-GitHub\git-commands.ps1 -RemoteUrl "https://github.com/<YOUR_GITHUB_USERNAME>/FSD-Workshop-I-Experiments.git"
```

## Result
The repository is cleanly initialized with proper `README.md`, `.gitignore`, modular folder structure for the Express + MongoDB project and all workshop experiments, and a clean initial commit ready to push to GitHub.  
Output evidence: [`../output/Experiment-10.png`](../output/Experiment-10.png).
