from fastapi import APIRouter, Query, UploadFile

from ..schemas import BookingIn, ConsentIn, ConsultIn, LinkReportIn, RescheduleIn
from ..store import get_or_404, not_connected

router = APIRouter(prefix="/api", tags=["patient"])


@router.get("/patients/me/overview")
def overview():
    return {"upcoming_appointments": [], "recent_consultations": [], "notifications": []}


@router.get("/patients/me")
def get_profile():
    return get_or_404(None, "Profile")  # TODO(db)


@router.put("/patients/me")
def update_profile(payload: dict):
    not_connected("Database")


@router.post("/ai/consult")
def consult(payload: ConsultIn):
    # TODO(ai): symptom extraction -> BioBERT -> Supervisor -> RAG (mild) / specialist RAG (serious or low confidence)
    not_connected("AI service")


@router.get("/consultations")
def list_consultations(from_: str | None = Query(None, alias="from"), to: str | None = None, severity: str | None = None):
    return []


@router.get("/consultations/{consultation_id}")
def get_consultation(consultation_id: str):
    return get_or_404(None, "Consultation")


@router.get("/consultations/{consultation_id}/report")
def download_report(consultation_id: str):
    return get_or_404(None, "Consultation")


@router.get("/doctors/filters")
def doctor_filters():
    return {"specialties": [], "cities": []}


@router.get("/doctors")
def list_doctors(q: str | None = None, specialty: str | None = None, city: str | None = None, availability: str | None = None):
    return []


@router.get("/doctors/{doctor_id}")
def get_doctor(doctor_id: str):
    return get_or_404(None, "Doctor")


@router.get("/diseases")
def search_diseases(q: str | None = None):
    return []  # TODO(rag): WHO / MedlinePlus / NHS


@router.get("/diseases/{slug}")
def get_disease(slug: str):
    return get_or_404(None, "Disease")


@router.get("/appointments")
def list_appointments():
    return []


@router.post("/appointments")
def book(payload: BookingIn):
    not_connected("Database")


@router.get("/appointments/{appointment_id}")
def get_appointment(appointment_id: str):
    return get_or_404(None, "Appointment")


@router.put("/appointments/{appointment_id}/reschedule")
def reschedule(appointment_id: str, payload: RescheduleIn):
    not_connected("Database")


@router.post("/appointments/{appointment_id}/cancel")
def cancel(appointment_id: str):
    not_connected("Database")


@router.get("/reports")
def list_reports():
    return []


@router.post("/reports")
async def upload_report(file: UploadFile):
    not_connected("Object storage")


@router.put("/reports/{report_id}/link")
def link_report(report_id: str, payload: LinkReportIn):
    not_connected("Database")


@router.get("/consents")
def get_consents():
    return {"rows": [], "log": []}


@router.put("/consents")
def set_consent(payload: ConsentIn):
    not_connected("Database")
