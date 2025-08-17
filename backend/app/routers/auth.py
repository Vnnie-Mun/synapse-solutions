from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..settings import settings
from ..db import SessionLocal
from sqlalchemy import text
import secrets

router = APIRouter()

class LoginRequest(BaseModel):
	email: str
	password: str

class SignupRequest(BaseModel):
	name: str
	email: str
	password: str
	role: str

@router.post('/login')
async def login(payload: LoginRequest):
	with SessionLocal() as db:
		res = db.execute(text("SELECT id, username, name, email, role FROM users WHERE email=:email"), {"email": payload.email}).fetchone()
		if not res:
			raise HTTPException(status_code=401, detail="Invalid credentials")
		token = secrets.token_hex(16)
		return {"token": token, "user": {"id": str(res.id), "username": res.username, "name": res.name, "email": res.email, "role": res.role, "skills": [], "enrollments": [], "badges": [], "xp": 0}}

@router.post('/signup')
async def signup(payload: SignupRequest):
	with SessionLocal() as db:
		existing = db.execute(text("SELECT 1 FROM users WHERE email=:email"), {"email": payload.email}).fetchone()
		if existing:
			raise HTTPException(status_code=400, detail="Email already exists")
		db.execute(text("INSERT INTO users (username,name,email,role,password_hash) VALUES (:u,:n,:e,:r,:p)"), {"u": payload.email.split('@')[0], "n": payload.name, "e": payload.email, "r": payload.role, "p": payload.password})
		db.commit()
		return await login(LoginRequest(email=payload.email, password=payload.password))