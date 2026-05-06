# Team Task Manager

A full-stack web application for managing projects and tasks with role-based access control.

## Features

- **Authentication**: Signup and Login with JWT tokens
- **Projects**: Create and manage projects with team members
- **Tasks**: Create, assign, and track tasks with statuses (To Do, In Progress, Done)
- **Dashboard**: Overview of tasks, status, and overdue items
- **Role-Based Access**: Admin and Member roles

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Vite, Tailwind CSS, Axios, React Router
- **Authentication**: JWT

## Deployment on Railway

1. Push your code to GitHub
2. Create a new project on Railway
3. Connect your GitHub repository
4. Add MongoDB as a service (Railway provides this)
5. Set environment variables in Railway:
   - `MONGODB_URI`: From Railway's MongoDB service
   - `JWT_SECRET`: Your secret key
   - `NODE_ENV`: production
6. Deploy!

## Local Development

1. Clone the repo
2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Create a `.env` file in `backend/` with your MongoDB URI and JWT secret
4. Start MongoDB locally
5. Run backend: `cd backend && npm run dev`
6. Run frontend: `cd frontend && npm run dev`
