// ============================================================
// Name     : John Patrick Mararac Comadre
// Section  : IV-BSIT A
// Activity : N3 - File Manager with fs and path
// Date     : November 28, 2026
// Usage    :
//   node index.js create <file> "<content>"
//   node index.js read   <file>
//   node index.js update <file> "<text to append>"
//   node index.js delete <file>
//   node index.js list
// ============================================================

const fs = require('fs');
const path = require('path');

// lahat ng files nasa "files" folder, path.join ang gamit
const FILES_DIR = path.join(__dirname, 'files');

// gagawin yung files folder kung wala pa
if (!fs.existsSync(FILES_DIR)) {
  fs.mkdirSync(FILES_DIR);
}

// path.basename para file name lang makuha, di makalabas ng files folder
function getFilePath(fileName) {
  return path.join(FILES_DIR, path.basename(fileName));
}

function createFile(fileName, content) {
  const filePath = getFilePath(fileName);
  if (fs.existsSync(filePath)) {
    console.log(`"${fileName}" already exists. Use "update" to add text to it.`);
    return;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Created "${path.basename(filePath)}".`);
}

function readFile(fileName) {
  try {
    const content = fs.readFileSync(getFilePath(fileName), 'utf8');
    console.log(`----- ${fileName} -----`);
    console.log(content);
  } catch (error) {
    // ENOENT = walang ganung file
    if (error.code === 'ENOENT') {
      console.log(`Cannot read: "${fileName}" does not exist.`);
    } else {
      console.log(`Error reading file: ${error.message}`);
    }
  }
}

// update = append, dinadagdag lang sa dulo ng file
function updateFile(fileName, text) {
  const filePath = getFilePath(fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`Cannot update: "${fileName}" does not exist. Use "create" first.`);
    return;
  }
  fs.appendFileSync(filePath, `\n${text}`, 'utf8');
  console.log(`Appended text to "${fileName}".`);
}

function deleteFile(fileName) {
  try {
    fs.unlinkSync(getFilePath(fileName));
    console.log(`Deleted "${fileName}".`);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.log(`Cannot delete: "${fileName}" does not exist.`);
    } else {
      console.log(`Error deleting file: ${error.message}`);
    }
  }
}

// ipapakita full path, file name, extension, at laman ng bawat file
function listFiles() {
  const fileNames = fs.readdirSync(FILES_DIR);
  if (fileNames.length === 0) {
    console.log('The files folder is empty.');
    return;
  }
  console.log(`Files in ${FILES_DIR}:\n`);
  fileNames.forEach((name, index) => {
    const fullPath = path.join(FILES_DIR, name);
    console.log(`#${index + 1}`);
    console.log(`  Full path : ${fullPath}`);
    console.log(`  File name : ${path.basename(fullPath)}`);
    console.log(`  Extension : ${path.extname(fullPath) || '(none)'}`);
    // inayos ko yung indent pag multi-line yung laman
    const contents = fs.readFileSync(fullPath, 'utf8').split('\n').join('\n              ');
    console.log(`  Contents  : ${contents}`);
    console.log('');
  });
  console.log(`Total files: ${fileNames.length}`);
}

function showUsage() {
  console.log('Commands:');
  console.log('  node index.js create <file> "<content>"');
  console.log('  node index.js read <file>');
  console.log('  node index.js update <file> "<text>"');
  console.log('  node index.js delete <file>');
  console.log('  node index.js list');
}

// kinukuha yung command, file name, at text galing process.argv
const [command, fileName, ...textParts] = process.argv.slice(2);
const text = textParts.join(' ');

console.log('File Manager by John Patrick Mararac Comadre\n');

const needsFileName = ['create', 'read', 'update', 'delete'];
if (needsFileName.includes(command) && !fileName) {
  console.log(`Please provide a file name for "${command}".`);
  showUsage();
} else {
  switch (command) {
    case 'create':
      createFile(fileName, text);
      break;
    case 'read':
      readFile(fileName);
      break;
    case 'update':
      updateFile(fileName, text);
      break;
    case 'delete':
      deleteFile(fileName);
      break;
    case 'list':
      listFiles();
      break;
    default:
      console.log(command ? `Unknown command "${command}".` : 'No command given.');
      showUsage();
  }
}
