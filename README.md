# Student Management REST API

A secure RESTful API for managing student records, built using Node.js, Express.js, PostgreSQL, and Prisma ORM.

The API supports user registration, login, JWT-based authentication, and complete student CRUD operations. It also includes request validation and security middleware.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Create, read, update, and delete student records
- User-specific student data access
- Request validation using Zod
- PostgreSQL database integration
- Prisma ORM
- Security headers using Helmet
- Login rate limiting
- Centralized error handling
- Postman API testing collection

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database operations |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| Zod | Request validation |
| Helmet | HTTP security headers |
| express-rate-limit | Rate limiting |
| Postman | API testing |

## Project Structure

```text
student-management-api/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── validations/
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── prisma7.config.ts
├── README.md
└── Student_Management_API.postman_collection.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/KrushnatSalavi/student-management-api.git
```

### 2. Navigate to the project directory

```bash
cd student-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/student_management?schema=public"
JWT_SECRET="your_long_random_secret"
PORT=5000
```

Replace the database password and JWT secret with your own values.

Never commit your actual `.env` file to GitHub.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Apply database migrations

```bash
npx prisma migrate deploy
```

### 7. Start the development server

```bash
npm run dev
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login and generate JWT | Public |
| GET | `/api/auth/profile` | Get logged-in user profile | Protected |

### Student Management APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/students` | Create a student | Protected |
| GET | `/api/students` | Get all students belonging to the user | Protected |
| PUT | `/api/students/:id` | Update a student | Protected |
| DELETE | `/api/students/:id` | Delete a student | Protected |

### Health Check

```http
GET /api/health
```

## Authentication

The API uses JSON Web Tokens (JWT) to protect private routes.

1. Register a user.
2. Login using registered credentials.
3. Receive a JWT token.
4. Include the token in the Authorization header when accessing protected routes.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database Models

### User

- id
- name
- email
- password
- createdAt
- updatedAt

### Student

- id
- name
- email
- age
- course
- createdById
- createdAt
- updatedAt

Each student record is associated with the user who created it.

## Security Features

- Passwords are hashed using bcrypt.
- JWT authentication protects private endpoints.
- Zod validates incoming request data.
- Helmet adds HTTP security headers.
- Rate limiting helps prevent excessive login attempts.
- Student records are restricted to their respective owners.
- Environment variables protect sensitive configuration.

## API Testing

The project includes a Postman collection:

`Student_Management_API.postman_collection.json`

Import this file into Postman to test authentication and student management endpoints.

Tested operations include:

- User registration
- User login
- Fetch user profile
- Create student
- Get all students
- Update student
- Delete student
- Unauthorized access

## Author

**Krushna Salavi**

GitHub: KrushnatSalavi