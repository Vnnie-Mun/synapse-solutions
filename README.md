# Innovators of Honour — Full-Stack Platform

A modern, responsive multi-dashboard platform blending learning roadmaps and an AI-powered HR marketplace, with events, startups, and global partnerships.

- Frontend: Next.js 14 (App Router, TypeScript, Tailwind, Zustand, Framer Motion)
- Backend: FastAPI (Python), SQLAlchemy (minimal schema bootstrap), Pydantic
- Database: PostgreSQL
- AI Models: OpenAI/Mistral via HTTP APIs (stubs with optional live calls)
- Deploy targets: Vercel/Netlify (frontend), Railway/Render (backend + Postgres)


## Repo Structure

```
/frontend         # Next.js app (App Router)
/backend          # FastAPI service (Uvicorn)
/infrastructure   # Docker Compose + env templates
```


## Prerequisites

Choose ONE local path:

- Docker path (recommended):
  - Docker Desktop or Docker Engine 24+
  - docker compose plugin

- Manual path (no Docker):
  - Node.js 18+ and npm
  - Python 3.11+
  - PostgreSQL 14+ (local or cloud: Supabase/Railway)

For cloud deploy:
- Frontend: Vercel (recommended) or Netlify
- Backend + DB: Railway (recommended) or Render (+ Supabase/Railway Postgres)


## Environment Variables

Create these files from the provided examples.

Frontend (`/frontend/.env.local`)
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Innovators of Honour
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_SUPPORTED_LOCALES=en,sw,fr,es
```

Backend (`/backend/.env`)
```
ENV=development
PORT=8000
CORS_ORIGINS=http://localhost:3000
DATABASE_URL=postgresql+psycopg2://postgres:postgres@db:5432/innovators
OPENAI_API_KEY=
MISTRAL_API_KEY=
JWT_SECRET=dev-secret-change-me
SEED_ON_START=true
RATE_LIMIT_PER_MIN=120
```

Compose (`/infrastructure/.env`)
```
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=innovators
POSTGRES_PORT=5432
FRONTEND_PORT=3000
BACKEND_PORT=8000
```


## Quick Start (Local, Docker Recommended)

1) Copy envs
```
cp ./infrastructure/.env.example ./infrastructure/.env
cp ./frontend/.env.example ./frontend/.env.local
cp ./backend/.env.example ./backend/.env
```

2) Start all services
```
docker compose -f infrastructure/compose.yml up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`
- DB: Postgres on `localhost:5432` (credentials from `infrastructure/.env`)

3) Seed data
- The backend bootstraps tables and seeds demo users/jobs when `SEED_ON_START=true`.
- Disable seeding for subsequent runs or production: set `SEED_ON_START=false`.

4) Smoke test
```
# Health check
curl -s http://localhost:8000/health

# Jobs list (should include seeded job after first seed)
curl -s http://localhost:8000/jobs | jq .
```


## Quick Start (Local, Manual)

- Database
  - Start Postgres locally or create a cloud DB (Supabase/Railway)
  - Build `DATABASE_URL`, e.g. `postgresql+psycopg2://postgres:postgres@localhost:5432/innovators`
  - Put it in `/backend/.env`

- Backend
```
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
- Frontend
```
cd frontend
npm install
npm run dev
```
- Open `http://localhost:3000`


## What’s Included (MVP)

- Auth (mock): Login/Signup returning a token and demo user
- Dashboards: Career, Hiring (jobs), Events, Startups, Global (skeleton UIs)
- Shared Layout: `Sidebar` + `TopNav` on dashboard routes
- AI Stubs: `/ai/job-analyze`, `/ai/profile-analyze` (calls providers if keys present)
- Wallet Mock: fund/disburse endpoints with in-memory store
- Seeding: demo Worker/Employer users and one job


## Backend API Overview

- Health: `GET /health`
- Auth: `POST /auth/login`, `POST /auth/signup`
- Users: `GET /users/{id}`, `PATCH /users/{id}`
- Jobs: `GET /jobs`, `POST /jobs`
- AI: `POST /ai/job-analyze`, `POST /ai/profile-analyze`
- Events: `GET /events`, `POST /events/register?uid=..&eventId=..`
- Startups: `GET /startups`, `POST /startups`
- Wallet: `GET /wallet?userId=..`, `POST /wallet/fund`, `POST /wallet/disburse`

Example calls
```
# Login (demo user seeded when SEED_ON_START=true)
curl -s -X POST http://localhost:8000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"worker@example.com","password":"dev"}' | jq .

# Create a job
curl -s -X POST http://localhost:8000/jobs \
  -H 'Content-Type: application/json' \
  -d '{"title":"Backend Dev","company":"Acme","location":"Remote","description":"Build APIs"}' | jq .

# Analyze job text
curl -s -X POST http://localhost:8000/ai/job-analyze \
  -H 'Content-Type: application/json' \
  -d '{"text":"We need a React/Node engineer for a remote role."}' | jq .

# Wallet: fund + disburse
curl -s -X POST http://localhost:8000/wallet/fund \
  -H 'Content-Type: application/json' \
  -d '{"userId":"employer-1","amount":1000,"currency":"USD"}' | jq .

curl -s -X POST http://localhost:8000/wallet/disburse \
  -H 'Content-Type: application/json' \
  -d '{"employerId":"employer-1","workerId":"worker-1","amount":250,"currency":"USD"}' | jq .
```


## Frontend Overview

- Routes
  - `/` Landing
  - `/login`, `/signup` (mock auth)
  - Dashboard routes (shared layout):
    - `/career`, `/hiring`, `/events`, `/startups`, `/global`
- State
  - Zustand store for auth (`/frontend/src/store/authStore.ts`)
- Config
  - Tailwind, basic theme tokens, Inter font
  - i18n locales configured (minimal usage in MVP)


## Deployment Guide

### 1) Database (Supabase or Railway)
- Create a Postgres instance
- Get connection URL (+ SSL params if required). Examples:
  - Supabase (require SSL): `postgresql+psycopg2://USER:PASSWORD@HOST:PORT/DB?sslmode=require`
  - Railway: use the provided `postgresql://...`, convert to SQLAlchemy format with `+psycopg2` if needed
- Set backend `DATABASE_URL` accordingly
- For first boot, leave `SEED_ON_START=true` to create tables and demo data, then set it to `false`

### 2) Backend (Railway recommended)
- Connect your repo and select the `backend` directory (Dockerfile present)
- Set env vars:
  - `PORT=8000`
  - `DATABASE_URL=<from step 1>`
  - `CORS_ORIGINS=<your frontend origin, e.g. https://your-app.vercel.app>`
  - `JWT_SECRET=<strong-secret>`
  - `SEED_ON_START=true` (first deploy only), then `false`
  - `OPENAI_API_KEY`, `MISTRAL_API_KEY` optional
- Railway auto-detects Dockerfile and runs Uvicorn on port 8000
- Verify health: `https://<railway-app>.up.railway.app/health`

Render alternative
- Create a Web Service pointing to `/backend`
- Build command: Docker (auto) or `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
- Set the same environment variables

### 3) Frontend (Vercel recommended)
- Import the repo and set the root to `/frontend`
- Environment variables:
  - `NEXT_PUBLIC_API_BASE_URL=https://<your-backend-domain>`
  - `NEXT_PUBLIC_APP_NAME=Innovators of Honour`
  - `NEXT_PUBLIC_DEFAULT_LOCALE=en`
  - `NEXT_PUBLIC_SUPPORTED_LOCALES=en,sw,fr,es`
- Build command: `npm install && npm run build`
- Output: `.next`
- After first backend boot/seed, switch the backend `SEED_ON_START=false`

Netlify alternative
- Set root to `/frontend`
- Build command: `npm run build`
- Publish directory: `.next`
- Note: SSR with Next.js 14 on Netlify may require an adapter/runtime; Vercel is recommended for best compatibility.

### 4) Domain & CORS
- Point your custom domain to Vercel/Netlify
- Update `CORS_ORIGINS` on the backend to include your production frontend domain(s)
- Redeploy backend to apply CORS changes


## Running Migrations

This scaffold bootstraps a minimal schema via SQL on startup (no Alembic migrations yet). For production-grade schemas:
- Add Alembic to `/backend` and maintain migrations
- Disable auto-bootstrap in `init_db` and replace with migration runs


## Observability & Operations

- Health check: `GET /health`
- Logs:
  - Backend: Uvicorn logs (Railway/Render dashboard)
  - Frontend: Vercel/Netlify build/runtime logs
- Rate limit (intent): `RATE_LIMIT_PER_MIN` config is stubbed for future enforcement


## Security Checklist (Production)

- Change `JWT_SECRET` to a long random value
- Use unique strong Postgres credentials; rotate regularly
- Ensure `SEED_ON_START=false`
- Set `CORS_ORIGINS` exactly to your frontend origins
- Prefer SSL DB connections (e.g., `?sslmode=require`)
- Don’t expose admin endpoints publicly (none added in MVP)


## Troubleshooting

- Frontend cannot reach backend
  - Verify `NEXT_PUBLIC_API_BASE_URL`
  - Check CORS errors in browser console; update `CORS_ORIGINS` and redeploy backend
- Backend cannot connect to DB
  - Check `DATABASE_URL` host/port/sslmode
  - Confirm DB instance is reachable from your backend host
- Docker compose port conflicts
  - Change `FRONTEND_PORT`/`BACKEND_PORT`/`POSTGRES_PORT` in `infrastructure/.env`
- Seeding repeats/overwrites
  - Set `SEED_ON_START=false` after the first successful boot with your production DB


## Local Development Tips

- Recommended workflow: run full stack with Docker Compose
```
docker compose -f infrastructure/compose.yml up --build
```
- Rebuild only the backend service when you change Python code
```
docker compose -f infrastructure/compose.yml build backend && \
  docker compose -f infrastructure/compose.yml up backend
```
- Or run backend manually (hot-reload) + frontend dev server
```
# terminal A
cd backend && python -m venv .venv && source .venv/bin/activate && \
  pip install -r requirements.txt && uvicorn app.main:app --reload --port 8000

# terminal B
cd frontend && npm install && npm run dev
```


## Roadmap (extend this scaffold)

- UI kit: integrate shadcn/ui components
- Rich dashboards: KPI charts (Recharts), RoadmapCard, Bootcamp Tabs, Progress Tracker
- Auth hardening: real JWTs, hashed passwords, role-based middleware
- Real-time features: WebSockets for chat/notifications
- AI: connect to OpenAI/Mistral endpoints with safe prompts and caching
- Migrations: Alembic + proper models
- Tests: backend pytest; frontend Playwright smoke tests
- CI: GitHub Actions for typecheck, lint, build


## License

Proprietary — for internal project use. Update to your preferred license as needed.
