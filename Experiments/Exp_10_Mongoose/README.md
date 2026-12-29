# Student REST API (Express + MongoDB)

Experiment 10 — FSD Workshop-I (`25VA351`). A clean, modular Express.js and MongoDB REST API structured for GitHub version control.

## Folder Structure

```text
Assignment_10/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── studentController.js
    ├── models/
    │   └── Student.js
    └── routes/
        └── studentRoutes.js
```

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas connection string)

## Setup & Run

```bash
npm install
cp .env.example .env
npm start
```

## API Endpoints

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| GET    | `/health`       | Health check           |
| GET    | `/students`     | Get all students       |
| POST   | `/students`     | Create a new student   |
| PUT    | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |

## Pushing to GitHub

```bash
git status
git add .
git commit -m "feat: add clean Express + MongoDB student REST API"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```
