# TODO API Testing Guide

## Base URL
http://localhost:5000

## Authentication Endpoints

### Register
POST /api/auth/register
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

### Login
POST /api/auth/login
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

## TODO Endpoints (Require Authorization Header)
Authorization: Bearer <token_from_login>

### Get All Todos
GET /api/todos

### Create Todo
POST /api/todos
```json
{
  "text": "Learn Express.js"
}
```

### Update Todo
PUT /api/todos/:id
```json
{
  "text": "Learn Express.js and MongoDB",
  "completed": true
}
```

### Delete Todo
DELETE /api/todos/:id

## Testing with curl

1. Register a user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

2. Login to get token:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

3. Use the token to create a todo:
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"text":"My first todo"}'
```
