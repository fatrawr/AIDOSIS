from typing import Literal

from pydantic import BaseModel


class LoginIn(BaseModel):
    email: str
    password: str
    role: Literal["patient", "doctor", "admin"] = "patient"


class EmailIn(BaseModel):
    email: str


class ResetIn(BaseModel):
    token: str
    password: str


class ConsultIn(BaseModel):
    session_id: str | None = None
    message: str


class BookingIn(BaseModel):
    doctor_id: str
    slot_id: str
    report_ids: list[str] = []
    share_ai_summary: bool = True
    consent: bool = False


class RescheduleIn(BaseModel):
    slot_id: str


class LinkReportIn(BaseModel):
    appointment_id: str | None = None


class ConsentIn(BaseModel):
    appointment_id: str | None = None
    doctor_id: str | None = None
    item_type: Literal["report", "ai_summary"]
    item_id: str | None = None
    granted: bool


class StatusIn(BaseModel):
    status: Literal["accepted", "declined", "completed"]


class ReviewIn(BaseModel):
    decision: Literal["approve", "reject", "request_info"]
    note: str | None = None
