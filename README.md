# Innovators of Honour — Full-Stack Platform

A modern, responsive multi-dashboard platform blending learning roadmaps, AI-powered HR marketplace, events, startups, and global partnerships.

- Frontend: Next.js (App Router, TypeScript, Tailwind, Zustand, Framer Motion)
- Backend: FastAPI (Python), SQLAlchemy, Pydantic
- Database: PostgreSQL
- AI Models: OpenAI/Mistral via HTTP APIs (stubs with fallbacks)
- Deploy targets: Vercel/Netlify (frontend), Railway/Render (backend + Postgres)

## Monorepo Structure

```
/frontend         # Next.js 14+ app
/backend          # FastAPI service
/infrastructure   # Docker compose and ops
```

## Quick Start (Local, Docker)

1) Copy envs

```
cp ./infrastructure/.env.example ./infrastructure/.env
cp ./frontend/.env.example ./frontend/.env.local
cp ./backend/.env.example ./backend/.env
```

2) Start services

```
docker compose -f infrastructure/compose.yml up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Postgres: localhost:5432 (see env for creds)

3) Seed data (runs automatically on backend boot). Disable by `SEED_ON_START=false`.

## Quick Start (Local, without Docker)

- Database: Start Postgres locally or use a cloud DB (Supabase/Railway). Set `DATABASE_URL`.

Backend
```
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend
```
cd frontend
npm install
npm run dev
```

## Environment Variables

Frontend (`frontend/.env.local`)
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Innovators of Honour
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_SUPPORTED_LOCALES=en,sw,fr,es
```

Backend (`backend/.env`)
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

Compose (`infrastructure/.env`)
```
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=innovators
POSTGRES_PORT=5432
FRONTEND_PORT=3000
BACKEND_PORT=8000
```

## Deploy

- Frontend (Vercel/Netlify): set env `NEXT_PUBLIC_API_BASE_URL` to your backend URL.
- Backend (Railway/Render): set `DATABASE_URL`, `CORS_ORIGINS`, and AI keys if needed.
- Database: Railway or Supabase Postgres. Run migrations/seed by setting `SEED_ON_START=true` initially.

## Features (MVP in this scaffold)

- Auth (mock): login/signup storing token in localStorage
- Dashboards: Career, Hiring, Events, Startups, Global (skeleton UIs)
- Components: Sidebar, TopNav, RoadmapCard, JobCard
- i18n: English/Swahili/French/Spanish basic strings
- AI endpoints: `/ai/job-analyze`, `/ai/profile-analyze` (stub; calls OpenAI/Mistral if keys present)
- Wallet flows (mock state)

## Scripts

Frontend
```
npm run dev
npm run build
npm run start
npm run lint
```

Backend
```
uvicorn app.main:app --reload --port 8000
pytest -q (if tests added)
```

## Notes

- This codebase is modular and designed to be extended. See `frontend/src/store` and `backend/app/api`.
- Ensure JWT secret and API keys are configured for non-dev environments.
