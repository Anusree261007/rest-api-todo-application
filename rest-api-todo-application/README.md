# TaskFlow — REST API Based To-Do Application

A responsive full-stack To-Do application built with **Node.js, Express, MongoDB, Mongoose, HTML, CSS, and JavaScript**. It demonstrates CRUD operations through a REST API.

## Features
- Create tasks with optional notes and due dates
- View tasks and summary counts
- Edit task title and description
- Mark tasks complete/in progress
- Delete tasks
- Filter all, active, and completed tasks
- Responsive dark interface
- MongoDB persistence and REST API endpoints

## Requirements
- Node.js (LTS recommended)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally
1. Extract the ZIP and open the project folder in VS Code.
2. Open a terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env`.
5. In `.env`, set `MONGODB_URI` to your MongoDB connection string. For local MongoDB:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
   PORT=5000
   ```
6. Start the app:
   ```bash
   npm start
   ```
7. Open **http://localhost:5000** in your browser.

For development auto-restart, run `npm run dev`.

## REST API
Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task (`title`, optional `description`, `dueDate`) |
| PATCH | `/api/tasks/:id` | Update task fields or completion |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | API health check |

### Example POST body
```json
{
  "title": "Complete assignment",
  "description": "Finish the REST API project",
  "dueDate": "2026-12-20"
}
```

## GitHub submission
Create a GitHub repository named `rest-api-todo-application`, then from the project folder run:
```bash
git init
git add .
git commit -m "Create REST API based To-Do application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rest-api-todo-application.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. **Do not upload `.env` or `node_modules`.**

## Project structure
```text
rest-api-todo-application/
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```
