# Experiment 02: File and Directory CRUD Operations (`fs` Module)

## Aim
Perform file and directory CRUD (Create, Read, Update, Delete) operations using the Node.js file system (`fs`) module.

## Steps to Run
```powershell
cd Experiment-02-File-Handling
npm start
# or: node index.js
```

## Operations Covered
- **Directory CRUD:** `fs.mkdir({ recursive: true })`, `fs.readdir()`, `fs.rename()`, `fs.rm({ recursive: true, force: true })`
- **File CRUD:** `fs.writeFile()`, `fs.readFile()`, `fs.appendFile()`, `fs.stat()`, `fs.rename()`, `fs.unlink()`, `fs.access()`

## Result
Successfully created, read, updated (appended and renamed), inspected metadata, and deleted both directories and files using `fs.promises`, leaving the workspace clean after verification.  
Output evidence: [`../output/Experiment-02.png`](../output/Experiment-02.png).
