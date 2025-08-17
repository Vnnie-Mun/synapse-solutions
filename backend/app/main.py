from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .settings import settings
from .routers import auth, ai, jobs, users, events, startups, wallet
from .db import init_db

app = FastAPI(title="Innovators of Honour API", version="0.1.0")

app.add_middleware(
	CORSMiddleware,
	allow_origins=[origin.strip() for origin in settings.CORS_ORIGINS.split(",")],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
	await init_db(seed=settings.SEED_ON_START)

@app.get("/health")
async def health():
	return {"status": "ok"}

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(jobs.router, prefix="/jobs", tags=["jobs"])
app.include_router(ai.router, prefix="/ai", tags=["ai"])
app.include_router(events.router, prefix="/events", tags=["events"])
app.include_router(startups.router, prefix="/startups", tags=["startups"])
app.include_router(wallet.router, prefix="/wallet", tags=["wallet"])