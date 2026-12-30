# To-Do List App – MongoDB and React Integration

A simple full-stack task manager. The React frontend communicates with an Express API, and the API stores tasks in MongoDB.

## Project folders

- `backend/` – Node.js, Express.js and Mongoose API.
- `frontend/` – React application created with Vite.
- `API_Documentation.md` – endpoint details, request examples and responses.

## Requirements

- Node.js 18 or later
- npm
- A MongoDB database (MongoDB Atlas or a local MongoDB server)

## Run the backend

1. Open a terminal in the `backend` folder.
2. Install packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` and rename the copy to `.env`.
4. Put your MongoDB connection string in `MONGODB_URI`. Do not add quotation marks around the value.
5. Keep `PORT=5000` and `CLIENT_URL=http://localhost:5173` for local development.
6. Start the server:

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:5000`. Open that address to check the server message.

## Run the frontend

1. Open another terminal in the `frontend` folder.
2. Install packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` and rename the copy to `.env`.
4. Keep `VITE_API_URL=http://localhost:5000/api` for local development.
5. Start React:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Features

- Add a task with a title and optional description.
- View tasks saved in MongoDB.
- Edit a task title and description.
- Mark a task as completed or pending.
- Delete a task.
- Search tasks and filter by all, pending or completed.
- Show loading and error messages.

## API overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get one task |
| PATCH | `/tasks/:id` | Update task details or status |
| DELETE | `/tasks/:id` | Delete a task |

See [API_Documentation.md](./API_Documentation.md) for request bodies and response examples.

## Deployment notes

Deploy the backend and frontend separately.

### Backend on Render

- Create a new Web Service and connect the repository.
- Set the root directory to `backend`.
- Build command: `npm install`.
- Start command: `npm start`.
- Add `MONGODB_URI` with your MongoDB Atlas connection string.
- Add `CLIENT_URL` with your deployed Netlify frontend URL.
- Render provides `PORT` automatically; the server uses it.

### Frontend on Netlify

- Create a new site from the same repository.
- Set the base directory to `frontend`.
- Build command: `npm run build`.
- Publish directory: `dist`.
- Add environment variable `VITE_API_URL` with the backend URL followed by `/api`, for example `https://your-backend.onrender.com/api`.
- Deploy again after setting the environment variable.

After deployment, update the backend's `CLIENT_URL` to the exact Netlify site URL and redeploy the backend.

## Environment variables

Backend (`backend/.env`):

- `MONGODB_URI` – MongoDB connection string.
- `PORT` – server port (Render sets this automatically).
- `CLIENT_URL` – frontend origin allowed by CORS.

Frontend (`frontend/.env`):

- `VITE_API_URL` – backend API base URL ending in `/api`.

Never upload `.env` files or database passwords to GitHub. Only the example files are included in this project.

## Testing

Start both applications and test the following in the browser:

1. Add a task and check that it appears in the list.
2. Refresh the page and check that the task is still present.
3. Edit the task title or description.
4. Mark the task completed and then pending again.
5. Search for a task and try each filter.
6. Delete a task.

The API can also be tested in Postman. Use the endpoint list and example JSON in `API_Documentation.md`.

## Implementation decisions and challenges

- The backend uses Express routes and a separate controller file so request handling stays organised.
- Mongoose stores task records in MongoDB. A UUID is generated on the server for each task and is used as the public task ID.
- The frontend uses React state to keep the task list and form inputs updated after API calls.
- The frontend uses Axios for HTTP requests and displays a message if a request fails.
- The main integration challenge is keeping the frontend API URL and backend CORS origin correct in local and deployed environments. These values are kept in environment variables so they can be changed without editing source files.
