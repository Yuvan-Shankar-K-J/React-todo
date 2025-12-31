# React Todo Application

A full-stack todo application built with React, TypeScript, Express.js, and MongoDB. This application features user authentication, secure password hashing, and a complete CRUD interface for managing todos.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Database Schema](#database-schema)
- [Authentication Flow](#authentication-flow)
- [Migration Script](#migration-script)
- [Development Scripts](#development-scripts)
- [Testing](#testing)

## 🎯 Overview

This is a modern, full-stack todo application that allows users to:
- Create accounts and securely log in
- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- View their personal todo list
- Maintain session persistence across browser refreshes

The application follows a clean separation between frontend and backend, with a RESTful API architecture.

## ✨ Features

### Authentication
- **User Registration**: Create new accounts with username, email, and password
- **User Login**: Secure authentication with email and password
- **JWT Token-based Authentication**: Stateless authentication using JSON Web Tokens
- **Session Persistence**: Tokens stored in localStorage for automatic login on page refresh
- **Password Security**: Passwords are hashed using bcryptjs with 12 salt rounds

### Todo Management
- **Create Todos**: Add new todo items with text
- **View Todos**: Display all todos sorted by creation date (newest first)
- **Update Todos**: Mark todos as complete or incomplete
- **Delete Todos**: Remove todos from the list
- **User-specific Todos**: Each user only sees and manages their own todos

### User Experience
- **Responsive Design**: Clean and modern UI
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Form Validation**: Client-side validation for all forms
- **Smooth Navigation**: Easy switching between login and signup

## 🛠 Tech Stack

### Frontend
- **React 19.2.0**: Modern UI library
- **TypeScript**: Type-safe JavaScript
- **Vite 7.2.4**: Fast build tool and dev server
- **React Context API**: State management for authentication
- **CSS**: Custom styling for components

### Backend
- **Node.js**: JavaScript runtime
- **Express.js 4.18.2**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose 7.5.0**: MongoDB object modeling
- **JWT (jsonwebtoken 9.0.3)**: Token-based authentication
- **bcryptjs 3.0.3**: Password hashing
- **CORS 2.8.5**: Cross-origin resource sharing
- **dotenv 16.3.1**: Environment variable management

### Development Tools
- **nodemon 3.0.1**: Auto-restart server during development
- **concurrently 8.2.0**: Run multiple commands simultaneously
- **ESLint**: Code linting
- **TypeScript ESLint**: TypeScript-specific linting

## 📁 Project Structure

```
react-todo/
├── server.js                 # Express server and API routes
├── migrate-todos.js          # Database migration script
├── package.json              # Root package.json (backend dependencies)
├── .env                      # Environment variables (create this)
│
├── todo/                     # Frontend React application
│   ├── src/
│   │   ├── App.tsx          # Main application component
│   │   ├── App.css          # Main app styles
│   │   ├── main.tsx         # React entry point
│   │   ├── index.css        # Global styles
│   │   │
│   │   ├── components/      # React components
│   │   │   ├── Login.tsx    # Login form component
│   │   │   ├── Signup.tsx   # Signup form component
│   │   │   └── Auth.css     # Authentication styles
│   │   │
│   │   └── context/         # React Context
│   │       └── AuthContext.tsx  # Authentication context provider
│   │
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   ├── vite.config.ts       # Vite configuration
│   ├── tsconfig.json        # TypeScript configuration
│   └── index.html           # HTML template
│
└── api-test.md              # API testing documentation
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher) or **yarn**
- **MongoDB** (running locally or MongoDB Atlas connection string)

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd react-todo
```

### Step 2: Install Dependencies

Install both root (backend) and frontend dependencies:

```bash
# Install root dependencies (backend)
npm install

# Install frontend dependencies
cd todo
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/todolist
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todolist

# JWT Secret (use a strong random string in production)
JWT_SECRET=your-secret-key-change-this-in-production

# Node Environment
NODE_ENV=development
```

**Important**: 
- Change `JWT_SECRET` to a strong, random string in production
- Update `MONGODB_URI` to your MongoDB connection string
- Never commit `.env` file to version control

## 🏃 Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend Server:**
```bash
npm start          # Production mode
# OR
npm run dev        # Development mode with nodemon
```

**Terminal 2 - Frontend:**
```bash
cd todo
npm run dev
```

### Option 2: Run Both Concurrently (Recommended for Development)

```bash
npm run dev-concurrent
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend dev server on `http://localhost:5173` (or next available port)

### Access the Application

Open your browser and navigate to:
- **Frontend**: `http://localhost:5173` (or the port shown in terminal)
- **Backend API**: `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

### Todo Endpoints

All todo endpoints require authentication. Include the JWT token in the Authorization header:
```http
Authorization: Bearer <your-token-here>
```

#### Get All Todos
```http
GET /api/todos
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "text": "Learn React",
    "completed": false,
    "user": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Create Todo
```http
POST /api/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Learn Express.js"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "text": "Learn Express.js",
  "completed": false,
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Learn Express.js and MongoDB",
  "completed": true
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "text": "Learn Express.js and MongoDB",
  "completed": true,
  "user": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Todo deleted successfully"
}
```

### Error Responses

All endpoints may return error responses:

```json
{
  "message": "Error message here"
}
```

Common status codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing or invalid token)
- `403`: Forbidden (invalid token)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

## 🎨 Frontend Architecture

### Component Structure

#### App.tsx
The main application component that:
- Wraps the app with `AuthProvider` for authentication context
- Manages todo state and API calls
- Handles authentication flow (login/signup)
- Renders the todo list interface

**Key Features:**
- Fetches todos on authentication
- Handles CRUD operations for todos
- Manages loading states
- Provides logout functionality

#### AuthContext.tsx
React Context for authentication state management:
- Stores user information and JWT token
- Persists authentication in localStorage
- Provides `login()`, `logout()`, and `isAuthenticated` to child components
- Automatically restores session on page refresh

**Context API:**
```typescript
{
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}
```

#### Login.tsx
Login form component:
- Email and password input fields
- Form validation
- Error message display
- Loading state during authentication
- Link to switch to signup

#### Signup.tsx
Registration form component:
- Username, email, password, and confirm password fields
- Password matching validation
- Error handling
- Loading state during registration
- Link to switch to login

### State Management

The application uses React's built-in state management:
- **Local State**: `useState` for component-specific state
- **Context API**: `AuthContext` for global authentication state
- **LocalStorage**: Persistence of authentication tokens

### API Integration

All API calls are made using the Fetch API:
- Base URL: `http://localhost:5000/api`
- JWT tokens included in Authorization headers
- Error handling with try-catch blocks
- Loading states for better UX

## 🔧 Backend Architecture

### Server Setup (server.js)

The Express server includes:
- **CORS Middleware**: Allows cross-origin requests from frontend
- **JSON Parser**: Parses JSON request bodies
- **Authentication Middleware**: Validates JWT tokens
- **Error Handling**: Global error handler middleware

### Authentication Middleware

```javascript
authenticateToken(req, res, next)
```

This middleware:
- Extracts JWT token from `Authorization` header
- Verifies token signature and expiration
- Attaches user information to `req.user`
- Returns 401/403 errors for invalid tokens

### Database Models

#### User Schema
```javascript
{
  username: String (required, unique, trimmed),
  email: String (required, unique, lowercase),
  password: String (required, minlength: 6, hashed),
  timestamps: true (createdAt, updatedAt)
}
```

**Password Hashing:**
- Passwords are automatically hashed before saving using bcryptjs
- Uses 12 salt rounds for security
- Hashing occurs in a pre-save hook

#### Todo Schema
```javascript
{
  text: String (required, trimmed),
  completed: Boolean (default: false),
  user: ObjectId (required, references User),
  timestamps: true (createdAt, updatedAt)
}
```

### Security Features

1. **Password Hashing**: bcryptjs with 12 salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 7 days
4. **User Isolation**: Users can only access their own todos
5. **Input Validation**: Server-side validation for all inputs
6. **Error Handling**: Secure error messages (no sensitive data leaked)

## 🔐 Authentication Flow

### Registration Flow
1. User fills out signup form (username, email, password, confirm password)
2. Frontend validates password match
3. POST request to `/api/auth/register`
4. Backend validates input and checks for existing user
5. Password is hashed and user is saved
6. JWT token is generated and returned
7. Token and user info stored in localStorage
8. User is redirected to todo list

### Login Flow
1. User enters email and password
2. POST request to `/api/auth/login`
3. Backend finds user by email
4. Password is compared with hashed password
5. If valid, JWT token is generated and returned
6. Token and user info stored in localStorage
7. User is redirected to todo list

### Protected Routes
1. User makes request to protected endpoint
2. Frontend includes JWT token in Authorization header
3. Backend middleware validates token
4. If valid, request proceeds; if invalid, 401/403 error returned

### Session Persistence
1. On page load, `AuthContext` checks localStorage for token
2. If token exists, user state is restored
3. User remains logged in across page refreshes
4. Logout clears localStorage and resets state

## 🔄 Migration Script

The `migrate-todos.js` script is used to migrate existing todos that don't have a user association to a default user. This is useful when upgrading from a version without user authentication.

### Usage
```bash
node migrate-todos.js
```

### What it does:
1. Connects to MongoDB
2. Finds all todos without a `user` field
3. Creates or finds a default user (`default@example.com`)
4. Associates orphaned todos with the default user
5. Reports migration results

**Default User Credentials:**
- Email: `default@example.com`
- Password: `password123`

**Note**: Change the default password after migration in production!

## 📜 Development Scripts

### Root Package.json Scripts

```bash
# Start server in production mode
npm start

# Start server in development mode (with nodemon)
npm run dev

# Start frontend dev server
npm run client

# Run both backend and frontend concurrently
npm run dev-concurrent

# Install all dependencies (root + frontend)
npm run install-all
```

### Frontend Package.json Scripts (in todo/ directory)

```bash
# Start Vite dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🧪 Testing

### Manual API Testing

You can test the API using:
1. **curl** commands (see `api-test.md`)
2. **Postman** or **Insomnia**
3. **Browser DevTools** Network tab
4. **Thunder Client** (VS Code extension)

### Example curl Commands

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Create Todo (replace YOUR_TOKEN):**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"text":"My first todo"}'
```

## 🚀 Production Deployment

### Frontend Build
```bash
cd todo
npm run build
```

The build output will be in `todo/dist/` directory.

### Environment Variables
Ensure all production environment variables are set:
- Strong `JWT_SECRET`
- Production MongoDB URI
- `NODE_ENV=production`

### Security Checklist
- [ ] Change default JWT_SECRET
- [ ] Use strong MongoDB credentials
- [ ] Enable HTTPS
- [ ] Set up CORS properly for production domain
- [ ] Review error messages (don't expose sensitive info)
- [ ] Set up rate limiting
- [ ] Use environment variables (never hardcode secrets)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC License

## 👤 Author

Created as a full-stack todo application demonstration.

## 🔮 Future Enhancements

Potential features to add:
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Todo search and filtering
- [ ] Drag and drop reordering
- [ ] Dark mode
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Todo sharing/collaboration
- [ ] Export todos to CSV/JSON
- [ ] Mobile app version
- [ ] Unit and integration tests
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] Pagination for large todo lists

---

**Happy Coding! 🎉**

