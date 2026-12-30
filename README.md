# Express Users API

A RESTful API built with Node.js and Express.js to perform CRUD operations on users.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Dotenv
- Nodemon
- Postman

## Features

- Create a new user
- Get all users
- Get a single user by ID
- Update an existing user
- Delete a user
- Request logging middleware
- Request body validation middleware
- Duplicate ID validation
- Centralized error-handling middleware
- Custom error messages and status codes

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /users | Create a new user |
| GET | /users | Get all users |
| GET | /users/:id | Get a single user |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Open the project folder

```bash
cd express-users-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

```env
PORT=3000
```

### 5. Start the server

For production:

```bash
npm start
```

For development:

```bash
npm run dev
```

Nodemon automatically restarts the server when changes are made.

## Base URL

```text
http://localhost:3000
```

## Sample User

```json
{
    "id": 1,
    "name": "Ali",
    "age": 20
}
```

## Middleware

### Request Logging Middleware

Logs the HTTP request method and URL in the terminal.

### Validation Middleware

Checks required fields before creating or updating a user.

### Error-Handling Middleware

Handles errors centrally and returns appropriate HTTP status codes and messages.

## Note

Currently, user data is stored in an in-memory array. All data is lost when the server restarts.

## Author

**Hasnain Almani**