# CityCare – Civic Complaint Management System

CityCare is a web application where citizens can submit civic complaints, track their status, and view complaint history. Admins can manage these complaints, assign them to departments, and view analytics.

## Tech Stack

- **Frontend:** React, Tailwind CSS, Vite, Axios, TanStack Query
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Authentication:** JSON Web Token (JWT)

## Project Structure

```text
CityCare/
├── frontend/             # React + Tailwind Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── Pages/
│   │   ├── Hooks/
│   │   └── Contexts/
│   └── ...
├── backend/              # Node.js + Express Backend
│   ├── config/           # Database configuration
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Auth & Upload middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── index.js          # Entry point
│   └── schema.sql        # Database schema
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js installed
- MySQL Server installed and running

### 1. Database Setup

1. Open your MySQL client (e.g., MySQL Workbench, XAMPP phpMyAdmin).
2. Create a database named `citycare_db`.
3. Import the `backend/schema.sql` file to create the necessary tables.

### 2. Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add the following:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=citycare_db
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```
4. Start the backend server:
   ```bash
   npm run dev
   # OR
   node index.js
   ```

### 3. Frontend Setup

1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT

### Complaints (Issues)
- `POST /api/issues` - Submit a new complaint (with image)
- `GET /api/issues` - Get all complaints (with filters)
- `GET /api/issues/my` - Get complaints of the logged-in user
- `GET /api/issues/:id` - Get complaint details & history
- `PATCH /api/issues/upvote/:id` - Upvote a complaint
- `DELETE /api/issues/:id` - Delete a complaint

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/complaints` - Get all complaints for admin
- `POST /api/admin/assign` - Assign complaint to department
- `POST /api/admin/update-status` - Update complaint status
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/:email/role` - Update user role

### Departments
- `GET /api/departments` - List all departments
- `POST /api/departments` - Create a new department

## Security Features

- **JWT Authentication:** Secure routes using Bearer tokens.
- **Password Hashing:** Using `bcryptjs` for storing passwords securely.
- **Role-Based Access:** Restricted endpoints for Admin and Staff.
- **Input Validation:** Ensuring data integrity before processing.
- **SQL Injection Protection:** Using prepared statements with `mysql2`.
