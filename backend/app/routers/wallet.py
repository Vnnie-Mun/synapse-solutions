from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class FundRequest(BaseModel):
	userId: str
	amount: float
	currency: str = 'USD'

class DisburseRequest(BaseModel):
	employerId: str
	workerId: str
	amount: float
	currency: str = 'USD'

WALLETS: dict[str, dict] = {}

@router.get('')
async def get_wallet(userId: str):
	w = WALLETS.get(userId) or {"userId": userId, "balance": 0.0, "currency": "USD", "history": []}
	WALLETS[userId] = w
	return w

@router.post('/fund')
async def fund(payload: FundRequest):
	w = WALLETS.get(payload.userId) or {"userId": payload.userId, "balance": 0.0, "currency": payload.currency, "history": []}
	w["balance"] += payload.amount
	w["history"].append({"id": str(len(w["history"])+1), "type": "Fund", "amount": payload.amount, "createdAt": "now"})
	WALLETS[payload.userId] = w
	return w

@router.post('/disburse')
async def disburse(payload: DisburseRequest):
	emp = WALLETS.get(payload.employerId) or {"userId": payload.employerId, "balance": 0.0, "currency": payload.currency, "history": []}
	wrk = WALLETS.get(payload.workerId) or {"userId": payload.workerId, "balance": 0.0, "currency": payload.currency, "history": []}
	if emp["balance"] < payload.amount:
		return {"ok": False, "error": "Insufficient funds"}
	emp["balance"] -= payload.amount
	wrk["balance"] += payload.amount
	emp["history"].append({"id": str(len(emp["history"])+1), "type": "Disburse", "amount": payload.amount, "createdAt": "now"})
	wrk["history"].append({"id": str(len(wrk["history"])+1), "type": "Payout", "amount": payload.amount, "createdAt": "now"})
	WALLETS[payload.employerId] = emp
	WALLETS[payload.workerId] = wrk
	return {"ok": True, "employer": emp, "worker": wrk}