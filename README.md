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

## Set 2 Activities

| Activity | Description | Folder |
|---|---|---|
| N4 – Basic HTTP Server | http server on port 8000 with Home, About, Contact, and a 404 page | [set2/n4-server](set2/n4-server) |
| N5 – REST-style API | Students API with GET, POST, PUT, and DELETE returning JSON | [set2/n5-api](set2/n5-api) |
| N6 – Middleware and API Testing | N5 API extended with logger and JSON header middleware | [set2/n6-middleware](set2/n6-middleware) |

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

**N4 – Basic HTTP Server**
```bash
cd set2/n4-server
npm start          # open http://localhost:8000, /about, /contact, and any other URL for 404
```

**N5 – REST-style API**
```bash
cd set2/n5-api
npm start          # API at http://localhost:3000/api/students (see set2/n5-api/README.md)
```

**N6 – Middleware and API Testing**
```bash
cd set2/n6-middleware
npm start          # same endpoints as N5, with logger output in the terminal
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

### N4 – Basic HTTP Server
![N4 home](set2/n4-server/screenshots/n4_1_home.png)
![N4 404](set2/n4-server/screenshots/n4_4_404_not_found.png)
![N4 server log](set2/n4-server/screenshots/n4_5_server_log.png)

### N5 – REST-style API
![N5 GET all](set2/n5-api/screenshots/n5_1_get_all_students.png)
![N5 POST 201](set2/n5-api/screenshots/n5_4_post_created_201.png)
![N5 GET 404](set2/n5-api/screenshots/n5_3_get_not_found_404.png)

### N6 – Middleware and API Testing
![N6 logger middleware output](set2/n6-middleware/screenshots/n6_8_logger_middleware_output.png)
![N6 PUT update](set2/n6-middleware/screenshots/n6_5_put_update.png)
