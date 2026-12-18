from fastapi import APIRouter, Request

from ..schemas import EmailIn, LoginIn, ResetIn

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login")
def login(payload: LoginIn):
    # TODO(db): verify credentials, derive role/name from the user record, issue a real JWT.
    # Until then the role is taken from the request and no identity data is invented.
    return {"token": "", "role": payload.role, "name": payload.email.split("@")[0]}


@router.post("/register")
async def register(request: Request):
    # TODO(db): create user, store credential files (doctor), queue verification email (Celery).
    await request.form()
    return {"message": "Registration received. Check your email to verify your account."}


@router.get("/verify/{token}")
def verify(token: str):
    # TODO(db): validate token; raise 400 when expired/invalid.
    return {"message": "Email verified."}


@router.post("/verify/resend")
def resend(payload: EmailIn):
    # TODO(db): re-send verification email via Celery.
    return {"message": "If the account exists, a new link has been sent."}


@router.post("/forgot")
def forgot(payload: EmailIn):
    # TODO(db): create reset token and email it.
    return {"message": "If the account exists, a reset link has been sent."}


@router.post("/reset")
def reset(payload: ResetIn):
    # TODO(db): validate token and update password hash.
    return {"message": "Password updated."}
