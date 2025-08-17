from fastapi import APIRouter
from pydantic import BaseModel
from ..settings import settings
import httpx

router = APIRouter()

class JobAnalyzeReq(BaseModel):
	text: str

class ProfileAnalyzeReq(BaseModel):
	text: str

@router.post('/job-analyze')
async def job_analyze(payload: JobAnalyzeReq):
	# Deterministic mock with light randomness omitted for stability
	parsed = {
		"category": "Software Engineering" if "engineer" in payload.text.lower() else "General",
		"skills": [s for s in ["React","Node","Python","Docker","AWS"] if s.lower() in payload.text.lower()] or ["Communication"],
		"requirements": ["3+ years experience", "Team player"],
		"seniority": "Mid",
		"location": "Remote" if "remote" in payload.text.lower() else None
	}
	# Optionally call a provider
	if settings.OPENAI_API_KEY:
		# Example: call OpenAI with a short prompt
		try:
			async with httpx.AsyncClient(timeout=6) as client:
				_ = client  # placeholder to avoid unused var
				# In a real call, send payload.text to completion API
		except Exception:
			pass
	return parsed

@router.post('/profile-analyze')
async def profile_analyze(payload: ProfileAnalyzeReq):
	return {
		"skills": [s for s in ["React","Python","SQL","Security"] if s.lower() in payload.text.lower()] or ["Generalist"],
		"experience": ["Built projects", "Contributed to open-source"],
		"education": ["BSc/Bootcamp (mock)"],
		"certs": ["Security+ (mock)"] if "security" in payload.text.lower() else [],
		"score": 72
	}