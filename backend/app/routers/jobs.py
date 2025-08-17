from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from ..db import SessionLocal
from sqlalchemy import text

router = APIRouter()

class JobCreate(BaseModel):
	title: str
	company: str
	location: str
	description: str
	skills: list[str] = []
	budgetType: str = 'Salary'

@router.get('')
async def list_jobs():
	with SessionLocal() as db:
		rows = db.execute(text("SELECT id,title,company,location,description,status FROM jobs ORDER BY id DESC")).fetchall()
		return [{"id": str(r.id), "title": r.title, "company": r.company, "location": r.location, "description": r.description, "status": r.status, "skills": []} for r in rows]

@router.post('')
async def create_job(payload: JobCreate):
	with SessionLocal() as db:
		res = db.execute(text("""
			INSERT INTO jobs (title,company,location,description,status)
			VALUES (:t,:c,:l,:d,'Open') RETURNING id
		"""), {"t": payload.title, "c": payload.company, "l": payload.location, "d": payload.description}).fetchone()
		db.commit()
		return {"id": str(res.id), **payload.model_dump(), "status": "Open"}