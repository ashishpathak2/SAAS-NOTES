# SaaS Notes - Frontend (Vite + React)

## Setup
1. Copy files into a folder.
2. Create `.env` with `VITE_API_URL` pointing to your backend (e.g., http://localhost:5000).
3. Install & run:

```bash
npm install
npm run dev
```

Open http://localhost:5173 (Vite's default) and login with seeded accounts from the backend.

## Notes
- The app stores the JWT in `localStorage` and user info in `localStorage.user`.
- Admins see an "Upgrade to Pro" button that calls `POST /api/tenants/:slug/upgrade`.
- Subscription enforcement is implemented on the backend; the frontend only displays errors returned by the API.
