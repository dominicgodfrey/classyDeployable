# Title: Classy

Classy is a course-review web app where students post anonymous ratings — course code, course title, grade, stars, and a written review — to help classmates decide what to take.

## Live Links

| Resource | URL |
|---|---|
| Frontend (deployed) | _Not yet deployed_ |
| Backend API (deployed) | _Not yet deployed_ |
| Demo video (Google Drive) | _Not yet recorded_ |

> Make sure the demo video sharing is set to **"Anyone with the link can view."**

## Tech Stack

- **Frontend:** React + Vite, React Router
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (bcrypt password hashing)
- **Hosting:** Render (frontend, static site) + Railway (backend); MongoDB Atlas (database)

## Features

- Post, view, edit, and delete anonymous course reviews (course code, title, grade, stars, review)
- Sign up, log in, and log out with JWT; posting/editing/deleting is gated behind auth
- Like/dislike reviews — one vote per user, toggleable

## Getting Started (Local Setup)

### Prerequisites

- Node.js 18+, a MongoDB connection string

### Installation & Run

```bash
# Backend
cd project/backend
npm install
npm start

# Frontend (in a separate terminal)
cd project/frontend
npm install
npm run dev
```

The frontend runs at <http://localhost:5173> and the backend at <http://localhost:3000> (update to match your setup).

## Environment Variables

List the variable **names** your app expects. **Do not commit real values or secrets.**

| Variable | Used by | Description |
|---|---|---|
| `MONGODB_URI` | backend | MongoDB connection string |
| `JWT_SECRET` | backend | Secret used to sign auth tokens |
| `CLIENT_URL` | backend | Allowed CORS origin (frontend URL) |
| `VITE_API_URL` | frontend | Base URL of the backend API |

## Project Structure

```
project/
├── frontend/    # React + Vite single-page app
└── backend/     # Express REST API
```

## Author

Dominic Godfrey — dsolgodfrey@gmail.com
