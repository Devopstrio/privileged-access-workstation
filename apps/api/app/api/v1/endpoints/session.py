from fastapi import APIRouter, Body
router = APIRouter()
@router.post('/start')
def start_session(data: dict = Body(...)):
    return {'session_id': 'PAW-SESSION-ABC123', 'status': 'ACTIVE', 'expires_at': '2026-04-30T17:00:00Z'}
