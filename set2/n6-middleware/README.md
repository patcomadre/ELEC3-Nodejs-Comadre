# N6 – Middleware and API Testing

**By:** John Patrick Mararac Comadre, IV-BSIT A

This is a copy of the N5 Students API, extended with two custom middleware functions in `middleware.js`:

| Middleware | What it does |
|---|---|
| `logger` | Logs the HTTP method, URL, and date/time of every request in the terminal |
| `jsonHeader` | Sets `Content-Type: application/json` for every response, so the route handlers no longer set it |

Each middleware calls `next()`, so every request flows: **logger → jsonHeader → route handler**.

## How to run

```bash
cd set2/n6-middleware
npm start
```

The API runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/students` | Returns all students |
| GET | `/api/students/:id` | Returns one student (404 if not found) |
| POST | `/api/students` | Adds a student from the JSON body (201) |
| PUT | `/api/students/:id` | Updates a student |
| DELETE | `/api/students/:id` | Removes a student |

Each endpoint was tested with Thunder Client / Postman. See the `screenshots` folder.
