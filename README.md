# 📚 Books REST API

A complete **RESTful CRUD API** built with **Express.js**.
Includes validation, error handling, logging middleware, and a browser-based UI tester.

---

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start with auto-restart (development)
npm start        # start in production mode
```

> Server → `http://localhost:3000`
> Frontend → `http://localhost:3000`
> API Base → `http://localhost:3000/api/books`

---

## 📁 Project Structure

```
books-api/
├── public/index.html          ← Frontend tester page
├── middleware/
│   ├── logger.js              ← Logs method + URL + timestamp
│   ├── validateBook.js        ← Validates POST/PUT request bodies
│   └── errorHandler.js        ← Global error handler (4-param)
├── routes/bookRoutes.js       ← Route → middleware → controller wiring
├── controllers/bookController.js ← All CRUD logic
├── data/books.js              ← In-memory array (acts as DB)
├── .env                       ← PORT=3000
└── server.js                  ← App entry point
```

---

## 📌 Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/:id` | Update a book (full replace) |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/health` | Server health check |

---

## 📦 Book Object

```json
{
  "id":     1,
  "title":  "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "year":   1925,
  "genre":  "Fiction",
  "pages":  180
}
```

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| id | Number | Auto | Auto-incremented |
| title | String | ✅ | Max 200 chars, unique |
| author | String | ✅ | — |
| year | Number | ✅ | 1000 – current year |
| genre | String | ✅ | — |
| pages | Number | ✅ | Min 1 |

---

## 📋 API Examples

### GET /api/books

```
GET http://localhost:3000/api/books
```
```json
{
  "success": true,
  "count": 5,
  "data": [ { "id": 1, "title": "The Great Gatsby", ... } ]
}
```

**With filters:**
```
GET /api/books?genre=Fiction
GET /api/books?search=gatsby
GET /api/books?author=Orwell
```

---

### GET /api/books/:id

```
GET http://localhost:3000/api/books/1
```

**200 OK:**
```json
{ "success": true, "data": { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "year": 1925, "genre": "Fiction", "pages": 180 } }
```

**404 Not Found:**
```json
{ "success": false, "message": "Book with id 99 not found" }
```

---

### POST /api/books

```
POST http://localhost:3000/api/books
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "year": 2008,
  "genre": "Technology",
  "pages": 431
}
```

**201 Created:**
```json
{ "success": true, "message": "Book created successfully", "data": { "id": 6, "title": "Clean Code", ... } }
```

**400 Validation Error:**
```json
{ "success": false, "message": "Validation failed", "errors": ["title is required", "year must be between 1000 and 2026"] }
```

---

### PUT /api/books/:id

```
PUT http://localhost:3000/api/books/1
Content-Type: application/json

{
  "title": "The Great Gatsby – Revised",
  "author": "F. Scott Fitzgerald",
  "year": 1925,
  "genre": "Classic Fiction",
  "pages": 200
}
```

**200 OK:**
```json
{ "success": true, "message": "Book updated successfully", "data": { "id": 1, "title": "The Great Gatsby – Revised", ... } }
```

---

### DELETE /api/books/:id

```
DELETE http://localhost:3000/api/books/1
```

**200 OK:**
```json
{ "success": true, "message": "Book deleted successfully", "data": { "id": 1, "title": "The Great Gatsby", ... } }
```

---

## 🔢 HTTP Status Codes

| Code | Meaning | Triggered When |
|------|---------|---------------|
| 200 | OK | GET, PUT, DELETE success |
| 201 | Created | POST success |
| 400 | Bad Request | Validation error / duplicate / bad ID |
| 404 | Not Found | Book ID doesn't exist |
| 500 | Server Error | Unexpected runtime error |

---

## 🧪 Testing with Postman

1. Open Postman
2. For GET: no body needed
3. For POST/PUT: set `Content-Type: application/json` in Headers tab, add JSON body
4. All 5 endpoints are testable via the frontend at `http://localhost:3000`

---

## 🌿 Environment Variables (.env)

```
PORT=3000
NODE_ENV=development
```