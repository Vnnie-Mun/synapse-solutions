from fastapi import APIRouter

router = APIRouter()

MOCK_EVENTS = [
	{"id": "1", "type": "Webinar", "title": "Monthly Webinar: AI & Faith", "date": "2025-09-10", "youtubeId": "dQw4w9WgXcQ", "registeredUserIds": []},
	{"id": "2", "type": "Workshop", "title": "DevOps Bootcamp Intro", "date": "2025-09-15", "location": "Nairobi+Virtual", "registeredUserIds": []},
]

@router.get('')
async def list_events():
	return MOCK_EVENTS

@router.post('/register')
async def register(uid: str, eventId: str):
	for e in MOCK_EVENTS:
		if e["id"] == eventId and uid not in e["registeredUserIds"]:
			e["registeredUserIds"].append(uid)
	return {"ok": True}