# N5 – Students REST API

**By:** John Patrick Mararac Comadre, IV-BSIT A

A REST-style API for **students**, built with Node.js's built-in `http` module.
The data is kept in an array inside the program (no database), and it starts with 3 sample students.

## How to run

```bash
cd set2/n5-api
npm start
```

The API runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | What it does | Success status |
|---|---|---|---|
| GET | `/api/students` | Returns all students | 200 |
| GET | `/api/students/:id` | Returns one student. Returns a 404 JSON message if the id does not exist. | 200 / 404 |
| POST | `/api/students` | Adds a new student from the JSON body and returns it | 201 |
| PUT | `/api/students/:id` | Updates an existing student (only the fields you send) | 200 / 404 |
| DELETE | `/api/students/:id` | Removes a student | 200 / 404 |

All responses are JSON. Invalid JSON or missing fields return **400**, and unknown routes return **404**.

## Example request bodies

**POST /api/students**
```json
{ "name": "Ana Reyes", "course": "BSIT", "year": 2 }
```

**PUT /api/students/3**
```json
{ "course": "BSIT", "year": 4 }
```
