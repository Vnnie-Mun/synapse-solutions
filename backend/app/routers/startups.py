from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class StartupCreate(BaseModel):
	name: str
	summary: str
	founders: list[str] = []
	stage: str = 'Idea'

MOCK_STARTUPS: list[dict] = [
	{"id":"1","name":"Gaya Onchain","summary":"Onchain developer tools","founders":["A Gaya"],"stage":"Seed","featured":True},
]

@router.get('')
async def list_startups():
	return MOCK_STARTUPS

@router.post('')
async def create_startup(payload: StartupCreate):
	item = {"id": str(len(MOCK_STARTUPS)+1), **payload.model_dump(), "featured": False}
	MOCK_STARTUPS.append(item)
	return item