from fastapi import APIRouter, Request

from ..schemas import StatusIn
from ..store import get_or_404, not_connected

router = APIRouter(prefix="/api/doctor", tags=["doctor"])


@router.get("/verification")
def verification_status():
    # TODO(db): return the real status: pending | approved | rejected (+ reason).
    return {"status": "approved", "reason": None}


@router.post("/verification")
async def resubmit(request: Request):
    not_connected("Object storage")


@router.get("/dashboard")
def dashboard():
    return {"todays_schedule": [], "pending_requests": [], "notifications": []}


@router.get("/appointments")
def list_appointments(status: str | None = None):
    return []


@router.get("/appointments/{appointment_id}")
def get_appointment(appointment_id: str):
    return get_or_404(None, "Appointment")


@router.patch("/appointments/{appointment_id}")
def update_status(appointment_id: str, payload: StatusIn):
    not_connected("Database")


@router.get("/profile")
def get_profile():
    return get_or_404(None, "Profile")


@router.put("/profile")
def update_profile(payload: dict):
    # TODO(db): save, then re-sync the doctor profile to the ChromaDB doctor collection.
    not_connected("Database")
