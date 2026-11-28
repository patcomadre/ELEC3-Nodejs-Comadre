# ELEC 3 – Node.js

**Name:** John Patrick Mararac Comadre
**Section:** IV-BSIT A
**Course:** ELEC 3 – Node.js
**Instructor:** Carl Gustaf Patrik B. Ferrer

## Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 – Project Setup | npm init, package.json, a dependency + dev dependency, and an npm start script | [set1/n1-setup](set1/n1-setup) |
| N2 – Modular Calculator | Command-line calculator split into custom modules (operations, formatter) | [set1/n2-calculator](set1/n2-calculator) |
| N3 – File Manager | Create, read, update, delete, and list text files using fs and path | [set1/n3-file-manager](set1/n3-file-manager) |

## How to Run

**N1 – Project Setup**
```bash
cd set1/n1-setup
npm install
npm start
```

**N2 – Modular Calculator**
```bash
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 20 5
node index.js multiply 6 7
node index.js divide 10 4
node index.js average 85 90 78
node index.js divide 10 0      # error: division by zero
node index.js power 2 3        # error: unknown operation
```

**N3 – File Manager**
```bash
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt "More text"
node index.js delete notes.txt
node index.js list
```

## Screenshots

### N1 – Project Setup
![N1 version check](set1/n1-setup/screenshots/n1_1_version_check.png)
![N1 package.json](set1/n1-setup/screenshots/n1_2_package_json.png)
![N1 npm start](set1/n1-setup/screenshots/n1_3_npm_start.png)

### N2 – Modular Calculator
![N2 operations and errors](set1/n2-calculator/screenshots/n2_operations_and_errors.png)

### N3 – File Manager
![N3 create, read, update](set1/n3-file-manager/screenshots/n3_1_create_read_update.png)
![N3 delete and errors](set1/n3-file-manager/screenshots/n3_2_delete_and_errors.png)
![N3 list](set1/n3-file-manager/screenshots/n3_4_list_full.png)
