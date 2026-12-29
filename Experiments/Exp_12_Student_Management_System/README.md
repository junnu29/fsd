# Experiment 12: Student Management System (React + Express + MongoDB + Docker + Render)

Full-stack Student Management System built with React (Vite), Express.js, and MongoDB (Mongoose), packaged with a multi-stage `Dockerfile` and configured for Render deployment via `render.yaml`.

## Features

- Add, edit, and delete student records (`name`, `rollNo`, `email`, `age`, `branch`, `semester`)
- Live search and branch filtering
- Summary statistics (total students, average age, branches represented)
- Accessible semantic HTML5 form & responsive table layout
- Multi-stage Docker build serving the React production bundle from Express
- Render Blueprint (`render.yaml`) ready for cloud deployment

## Run Locally (Development)

```bash
# 1. Backend
cd backend
npm install
npm start

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## Run with Docker

```bash
docker build -t sms-app .
docker run --rm -p 5000:5000 -e MONGO_URI="mongodb://host.docker.internal:27017/studentDB" sms-app
# Or with MongoDB container:
docker compose up --build
```

## Deploy on Render

1. Push `Exp_12_Student_Management_System` to a GitHub repository.
2. In Render, choose **New + -> Blueprint** (or **Web Service** with **Runtime: Docker**).
3. Set the `MONGO_URI` environment variable to your MongoDB Atlas connection string.
4. Render builds `./Dockerfile`, runs health checks at `/api/health`, and deploys the app.
