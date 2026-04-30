from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, access, session, policy, audit, risk, metrics
)

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(access.router, prefix="/access", tags=["access"])
api_router.include_router(session.router, prefix="/session", tags=["session"])
api_router.include_router(policy.router, prefix="/policy", tags=["policy"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(risk.router, prefix="/risk", tags=["risk"])
api_router.include_router(metrics.router, prefix="/metrics", tags=["metrics"])
