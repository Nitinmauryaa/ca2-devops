# Basic Todo App

A very simple todo app with a Node.js and Express backend, plus a basic frontend.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## API

- `GET /health` - health check
- `GET /api/todos` - list todos
- `POST /api/todos` - add todo
- `PATCH /api/todos/:id` - mark todo done or undone
- `DELETE /api/todos/:id` - delete todo

## Docker

```bash
docker build -t basic-todo-app .
docker run -p 3000:3000 basic-todo-app
```

## GitHub Actions

The workflow in `.github/workflows/ci-cd.yml` installs dependencies and builds the Docker image on every pull request.

On pushes to `main`, it also logs in to Docker Hub and pushes the image using these GitHub secrets:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
