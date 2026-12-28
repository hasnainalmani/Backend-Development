# Express Users API

A basic RESTful API built using Node.js and Express.js to perform CRUD operations on users.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Dotenv
- Nodemon
- Postman

## Features

- Create a new user
- Retrieve all users
- Retrieve a user by ID
- Update an existing user
- Delete a user
- HTTP status code handling

## API Endpoints

| Method |   Endpoint   |    Description     |

| POST       /users         Create a user    | 
| GET        /users         Get all users    |
| GET        /users/:id     Get a user by ID |
| PUT        /users/:id     Update a user    |
| DELETE     /users/:id     Delete a user    |

## Installation

1. Clone the repository.
2. Navigate to the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
PORT=3000
```

5. Start the server:

```bash
node server.js
npm run dev
```

## Base URL

http://localhost:3000

## Sample User

```json
{
    "id": 1,
    "name": "Ali",
    "age": 18
}
```

## Note

This project uses an in-memory array. Data is reset when the server restarts.

## Author

Hasnain Almani