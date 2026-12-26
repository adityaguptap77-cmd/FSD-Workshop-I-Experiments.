'use strict';

const fs = require('fs').promises;
const path = require('path');

const baseDir = path.join(__dirname, 'sandbox-data');
const renamedDir = path.join(__dirname, 'sandbox-data-renamed');
const noteFile = path.join(renamedDir, 'notes.txt');
const movedFile = path.join(renamedDir, 'student-notes.txt');

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function cleanupPreviousRun() {
  await fs.rm(baseDir, { recursive: true, force: true });
  await fs.rm(renamedDir, { recursive: true, force: true });
}

async function runFileSystemCRUD() {
  console.log('==============================================================');
  console.log(' EXPERIMENT 02: FILE & DIRECTORY CRUD (Node.js fs Module)');
  console.log('==============================================================');

  await cleanupPreviousRun();

  console.log('\n[DIRECTORY OPERATIONS]');

  await fs.mkdir(path.join(baseDir, 'nested'), { recursive: true });
  console.log('1. CREATE dir  : Created sandbox-data/ and sandbox-data/nested/');

  const entriesBefore = await fs.readdir(baseDir);
  console.log(`2. READ dir    : Contents of sandbox-data/ -> [${entriesBefore.join(', ')}]`);

  await fs.rename(baseDir, renamedDir);
  console.log('3. RENAME dir  : sandbox-data/ -> sandbox-data-renamed/');

  console.log('\n[FILE OPERATIONS]');

  const initialContent = 'Name: Aditya Gupta\nCourse: FSD Workshop-I (25VA351)\nExperiment: 02 - fs CRUD\n';
  await fs.writeFile(noteFile, initialContent, 'utf8');
  console.log('4. CREATE file : Created notes.txt');

  const readInitial = await fs.readFile(noteFile, 'utf8');
  console.log('5. READ file   : Initial contents of notes.txt:');
  readInitial.trimEnd().split('\n').forEach((line) => console.log(`   | ${line}`));

  await fs.appendFile(noteFile, 'Status: Updated with fs.appendFile()\n', 'utf8');
  const stats = await fs.stat(noteFile);
  console.log(`6. UPDATE file : Appended new line (size=${stats.size} bytes)`);

  await fs.rename(noteFile, movedFile);
  console.log('7. RENAME file : notes.txt -> student-notes.txt');

  const readUpdated = await fs.readFile(movedFile, 'utf8');
  console.log('8. READ file   : Updated contents of student-notes.txt:');
  readUpdated.trimEnd().split('\n').forEach((line) => console.log(`   | ${line}`));

  const entriesAfter = await fs.readdir(renamedDir);
  console.log(`9. READ dir    : Contents of sandbox-data-renamed/ -> [${entriesAfter.join(', ')}]`);

  await fs.unlink(movedFile);
  console.log(`10. DELETE file: Removed student-notes.txt (exists=${await exists(movedFile)})`);

  await fs.rm(renamedDir, { recursive: true, force: true });
  console.log(`11. DELETE dir : Removed sandbox-data-renamed/ (exists=${await exists(renamedDir)})`);

  console.log('\nAll file and directory CRUD operations completed successfully.');
}

runFileSystemCRUD().catch((err) => {
  console.error('File handling error:', err);
  process.exitCode = 1;
});
