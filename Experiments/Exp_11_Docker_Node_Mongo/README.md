# Experiment 11: Dockerize Node.js + MongoDB App

## Build & Run Docker Image Locally

1. Build the Docker image:
   ```bash
   docker build -t exp11-node-mongo .
   ```

2. Run the container (connecting to local MongoDB on host):
   ```bash
   docker run --rm -p 3011:3011 -e MONGO_URI="mongodb://host.docker.internal:27017/studentDB" exp11-node-mongo
   ```

3. Or run both Node.js and MongoDB together with Docker Compose:
   ```bash
   docker compose up --build
   ```
