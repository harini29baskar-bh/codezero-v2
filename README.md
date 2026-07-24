# CodeZero — Merged Full-Stack App

This is your React frontend wired up to your Express/MongoDB backend, with real
JWT-based auth replacing Firebase. Two folders:

- `backend/` — Express + MongoDB API (auth, progress, leaderboard)
- `frontend/` — React + Vite app

## What changed

**Backend**
- Implemented `userController.js` (register/login with bcrypt + JWT, get user(s))
- Implemented `progressController.js` (save/get/reset progress, leaderboard)
- Redesigned `Progress` model to one document per user — `{ completed, dates }` —
  to match exactly what the frontend already tracks in memory (no per-problem docs)
- Added `utils/stats.js` — server-side port of the frontend's XP/streak math, so
  leaderboard numbers always match what a user sees in their own UI
- `routes/progress.js` now applies the existing `auth` middleware to every route
  except the public leaderboard

**Frontend**
- Removed Firebase entirely (`firebase.js`, the `firebase` package, all
  Firestore/Firebase Auth calls)
- Added `src/api.js` — a small fetch wrapper that attaches the JWT and talks to
  the backend
- `AuthContext` now calls `/api/users/register` and `/api/users/login`, and
  stores the JWT + user in `localStorage`
- `ProgressContext` now loads/saves progress via `/api/progress`
- `useLeaderboard` polls `/api/progress/leaderboard/all` every 15s (and
  immediately whenever your own solved count changes)
- `Login.jsx` no longer has an "offline mode" branch — there's always a real
  backend now
- `vite.config.js` proxies `/api` to `http://localhost:5000` in dev, and
  `.env.example` shows the `VITE_API_URL` override if you deploy the backend
  elsewhere

## Running it locally

**1. Backend**

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI (a local mongod or an Atlas URI) and JWT_SECRET
npm run dev             # starts on http://localhost:5000
```

**2. Frontend**

```bash
cd frontend
npm install              # firebase is gone from package.json, so this pulls a clean set
cp .env.example .env     # defaults to http://localhost:5000/api, edit if needed
npm run dev               # starts on http://localhost:5173
```

Because of the Vite proxy, the frontend will forward any `fetch("/api/...")`
style calls to the backend automatically — but `src/api.js` uses the full
`VITE_API_URL` by default, so either style works.

## Deploying

- Backend: deploy to something like Render/Railway/Fly, set `MONGO_URI` (e.g.
  MongoDB Atlas) and `JWT_SECRET` as environment variables there.
- Frontend: deploy to Vercel/Netlify, set `VITE_API_URL` to your live backend's
  `https://.../api` URL.
- Make sure the backend's CORS (currently wide open via `cors()`) is fine for
  your setup, or lock it down to your frontend's origin before going to
  production.

## Notes / things worth double-checking

- `JWT_SECRET` in `.env.example` is a placeholder — generate a real random
  secret for anything beyond local testing.
- The leaderboard endpoint (`GET /api/progress/leaderboard/all`) is
  intentionally public (no login required) so it can be shown before signing
  in, if you want that later. Everything else requires a valid JWT.
- Password reset / email verification aren't implemented — the original stub
  routes didn't have them either, so this keeps scope to what existed.
