const fs = require("fs/promises");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

// CREATE
async function createFile(filePath, content) {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, content, "utf8");
  console.log(`[CREATE] Created file: ${path.basename(filePath)}`);
}

// READ
async function readFile(filePath) {
  const data = await fs.readFile(filePath, "utf8");
  console.log(`[READ] Contents of ${path.basename(filePath)}:\n${data}`);
  return data;
}

// UPDATE (append or overwrite)
async function appendToFile(filePath, extraContent) {
  await fs.appendFile(filePath, extraContent, "utf8");
  console.log(`[UPDATE - Append] Appended content to ${path.basename(filePath)}`);
}

async function replaceFileContent(filePath, newContent) {
  await fs.writeFile(filePath, newContent, "utf8");
  console.log(`[UPDATE - Replace] Updated ${path.basename(filePath)}`);
}

// DELETE
async function deleteFile(filePath) {
  await fs.unlink(filePath);
  console.log(`[DELETE] Deleted file: ${path.basename(filePath)}`);
}

async function runCrudDemo() {
  const sampleTxt = path.join(DATA_DIR, "experiment2.txt");
  const tempTxt = path.join(DATA_DIR, "temp_record.txt");

  console.log("=== Experiment 2: File CRUD Operations using fs module ===\n");

  // 1. CREATE
  await createFile(sampleTxt, "Line 1: Initial record created using fs.writeFile.\n");
  await createFile(tempTxt, "Temporary file to demonstrate deletion.\n");

  // 2. READ
  await readFile(sampleTxt);

  // 3. UPDATE
  await appendToFile(sampleTxt, "Line 2: Appended using fs.appendFile.\n");
  await readFile(sampleTxt);

  await replaceFileContent(
    sampleTxt,
    "Line 1: Updated record via fs.writeFile.\nLine 2: Retained after update.\n"
  );
  await readFile(sampleTxt);

  // 4. DELETE
  await deleteFile(tempTxt);

  const remainingFiles = await fs.readdir(DATA_DIR);
  console.log("[LIST] Remaining files in data directory:", remainingFiles);
}

if (require.main === module) {
  runCrudDemo().catch((err) => {
    console.error("FS CRUD Error:", err);
    process.exit(1);
  });
}

module.exports = {
  createFile,
  readFile,
  appendToFile,
  replaceFileContent,
  deleteFile
};
