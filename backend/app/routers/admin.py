from fastapi import APIRouter

from ..schemas import ReviewIn
from ..store import get_or_404, not_connected

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/doctors")
def list_doctors(status: str | None = None):
    return {"items": [], "counts": {"pending": 0, "verified": 0, "rejected": 0}}


@router.get("/doctors/{doctor_id}")
def get_doctor(doctor_id: str):
    return get_or_404(None, "Doctor")


@router.post("/doctors/{doctor_id}/review")
def review(doctor_id: str, payload: ReviewIn):
    not_connected("Database")  # TODO(db): persist decision and notify the doctor


@router.get("/audit")
def audit(status: str | None = None):
    return {
        "counts": {"open": 0, "resolved": 0},
        "health": {},  # TODO: api / ai_service / redis_celery / database -> "ok" | "down"
        "events": [],
    }


@router.get("/audit/{event_id}")
def audit_event(event_id: str):
    return get_or_404(None, "Audit event")
