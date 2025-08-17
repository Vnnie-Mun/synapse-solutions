from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..db import SessionLocal
from sqlalchemy import text

router = APIRouter()

class UserUpdate(BaseModel):
	name: str | None = None
	bio: str | None = None
	location: str | None = None
	skills: list[str] | None = None

@router.get('/{user_id}')
async def get_user(user_id: int):
	with SessionLocal() as db:
		row = db.execute(text("SELECT id, username, name, email, role FROM users WHERE id=:id"), {"id": user_id}).fetchone()
		if not row:
			raise HTTPException(status_code=404, detail="User not found")
		return {"id": str(row.id), "username": row.username, "name": row.name, "email": row.email, "role": row.role, "skills": [], "enrollments": [], "badges": [], "xp": 0}

@router.patch('/{user_id}')
async def update_user(user_id: int, payload: UserUpdate):
	# Minimal stub: only name
	with SessionLocal() as db:
		db.execute(text("UPDATE users SET name=:n WHERE id=:id"), {"n": payload.name or '', "id": user_id})
		db.commit()
		return await get_user(user_id)