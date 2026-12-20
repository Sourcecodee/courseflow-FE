# CourseFlow Frontend

A premium, responsive Learning Management System built with React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query and Lucide React.

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. Copy `.env.example` to `.env` and set `VITE_API_URL` if the backend runs elsewhere.

## Authentication

Authentication is backed by the CourseFlow Express API (`courseflow-api`), using HTTP-only session cookies.

- `POST /api/auth` — register (student or instructor)
- `POST /api/auth/login` — sign in
- `GET /api/auth/me` — restore the current session
- `POST /api/auth/forgot-password` — request a reset token
- `POST /api/auth/reset-password` — set a new password
- `POST /api/auth/logout` — end the session

Because no email provider is configured, the development API returns a reset token in the forgot-password response. The UI shows a ready-to-use reset link in that case.

Run the backend with `npm run dev` in `courseflow-api` (MongoDB must be running).

## Roles

The dashboard and navigation adapt to the signed-in user's role (`student`, `instructor`, `admin`). New registrations create student or instructor accounts; administrator accounts are provisioned in the database.

## Scripts

- `npm run dev` — development server
- `npm run build` — type-check and production build
- `npm run preview` — serve the production build
- `npm run typecheck` — TypeScript only
# courseflow-FE
