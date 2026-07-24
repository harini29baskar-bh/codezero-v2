# CodeZero V2 — React Edition

A 200-problem DSA tracker with a **real, working, multi-user leaderboard** — rebuilt
from your original HTML/CSS/JS app into React + Firebase.

## What changed from the original

- **The leaderboard now actually works.** The old version used a `window.storage`
  API that only exists inside Claude.ai artifacts. Outside of that (i.e. on real
  hosting), it silently fell back to `localStorage`, which is per-browser — so
  every visitor only ever saw a fake copy of the leaderboard containing just their
  own data. There was also a duplicate `id="community-toggle"` on two different
  buttons in the HTML, which broke one of the two toggle buttons entirely. Both
  are fixed here: real accounts + a shared Firestore database + one clean toggle.
- Rebuilt entirely in React (Vite), with clean component boundaries instead of
  one 2,960-line `script.js`.
- Real-time sync: solve a problem on your phone, see it update instantly on your
  laptop, and see your rank change live on everyone else's leaderboard.
- New: levels & XP, 14 unlockable achievement badges, a rotating motivational
  quote banner, a "continue where you left off" button, smoother progress-ring /
  progress-bar animations, and confetti that scales up for day vs. phase
  completions.
- All 200 problems and 10 phases were extracted programmatically from your
  original file, not retyped — so the content is guaranteed identical.

## 1. Run it locally (works immediately, no setup)

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. Without Firebase configured, the app runs in
**offline/local mode** — you can log in with any name (no password needed), and your
progress saves to your browser's `localStorage`, just like before. This is only
so you can preview it: with 200 real users, you want Firebase turned on (next
step) so the leaderboard is real for everyone.

## 2. Turn on the real shared leaderboard (Firebase, free tier)

1. Go to https://console.firebase.google.com → **Add project** → give it any
   name → you can skip Google Analytics.
2. In the left sidebar, click **Build → Firestore Database → Create database**.
   Choose **Start in test mode** for now (rules below lock it down properly),
   pick any region close to your users.
3. Click **Build → Authentication → Get started**, then under **Sign-in
   method** enable **Email/Password**.
4. Click the gear icon (⚙) → **Project settings** → scroll to **Your apps** →
   click the **</>** (web) icon → register an app (any nickname, no hosting
   needed) → it will show you a `firebaseConfig` object with 6 values.
5. In this project, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
5. Paste the 6 values from step 3 into `.env`, e.g.:
   ```
   VITE_FIREBASE_API_KEY=AIza...
   VITE_FIREBASE_AUTH_DOMAIN=yourapp.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=yourapp
   VITE_FIREBASE_STORAGE_BUCKET=yourapp.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
   ```
6. Restart `npm run dev`. The login screen will now show email/password
   fields and real sign-up — you're live.

### Firestore security rules

Test mode opens your database to anyone for 30 days, then locks it. For an
ongoing classroom app, go to **Firestore → Rules** and use this — it uses real
Firebase Authentication, so each person can only ever write to their *own*
progress document:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /progress/{userId} {
      allow read: if true;                        // leaderboard needs to read everyone
      allow write: if request.auth != null
                   && request.auth.uid == userId;  // you can only ever write your own doc
    }
  }
}
```

This is real security: every write is tied to a verified, logged-in Firebase
account (`request.auth.uid`), so nobody can edit anyone else's progress from
the browser console, no matter what they try. Accounts use standard email +
password sign-in — Firebase handles the password hashing/storage, not this
app.

## 3. Deploy it

Any static host works since this is a Vite app:

```bash
npm run build
```

This produces a `dist/` folder. Drag it into
[Netlify Drop](https://app.netlify.com/drop), or connect the repo to Vercel /
Netlify / GitHub Pages and set the same 6 `VITE_FIREBASE_*` env vars in that
host's dashboard (not in the repo — keep `.env` out of git, it's already in
`.gitignore`).

## Project structure

```
src/
  data/           200 problems, 10 phases, quotes, achievements
  utils/          streak/XP/phase-unlock math
  firebase.js     Firebase init (reads from .env)
  context/        Auth, Progress (Firestore sync), Toast/confetti feedback
  hooks/          useLeaderboard — the real-time leaderboard listener
  components/     Header, Sidebar, ProblemTrail/Card, Leaderboard, Login, etc.
```
