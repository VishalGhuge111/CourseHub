# Course Learning Platform - MERN Stack

A full-stack course learning application built with MongoDB, Express, React, and Node.js.

## Tech Stack

**Frontend:**
- React (Vite)
- React Router DOM
- Axios
- Tailwind CSS

**Backend:**
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs

## Project Structure

```
project-root/
├── frontend/
├── backend/
└── README.md
```

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

**Backend (.env)**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/course-platform
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:5000
```

### 3. Database Setup

Ensure MongoDB is running locally or update MONGO_URI with your MongoDB connection string.

### 4. Seed Database

```bash
cd backend
npm run seed
```

This creates:
- One admin user (email: admin@example.com, password: admin123)
- Three sample courses

### 5. Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Frontend runs on http://localhost:5173

## Features

- User authentication with JWT
- Admin course management
- Course enrollment
- Progress tracking
- Responsive Tailwind CSS UI
- Protected routes
- Role-based access control

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:slug` - Get course detail
- `POST /api/courses` - Create course (admin)
- `PUT /api/courses/:id` - Update course (admin)
- `DELETE /api/courses/:id` - Delete course (admin)

### Enrollments
- `POST /api/enroll` - Enroll in course
- `GET /api/enrollments/me` - Get user enrollments
- `PUT /api/enrollments/:id/progress` - Update lesson progress

### Admin
- `GET /api/admin/users` - List all users (admin)
