# Part 2 – React To-Do List

This folder contains the React frontend. It uses Axios to communicate with the Express backend.

## Setup

1. Run `npm install` in this folder.
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_URL` to the backend API address. Locally, use `http://localhost:5000/api`.
4. Run `npm run dev` and open the URL shown in the terminal.

## Features

- Create a task with a title and optional description.
- Display tasks received from the backend.
- Edit task details.
- Change a task between completed and pending.
- Delete tasks.
- Search and filter the task list.
- Show loading and error messages.

## Main files

- `src/App.jsx` – page layout, React state and API calls.
- `src/main.jsx` – starts the React application.
- `src/style.css` – page styling and responsive layout.

For production deployment, set `VITE_API_URL` to the deployed backend URL ending in `/api` and build with `npm run build`.
