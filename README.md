# AIDOSIS — full-stack prototype

A React + Tailwind frontend and FastAPI backend based on the supplied AIDOSIS sitemap, workflows and seven-page screen-design PDF.

## State
- No dummy data. Frontend pages render empty/loading/error states from `/api`.
- Backend routers return empty results; `TODO(db)` / `TODO(ai)` mark where to attach the database and AI service. Unconnected writes return 501.
- Dev-only: `/api/auth/login` trusts the role sent by the client; `/api/doctor/verification` returns `approved`.

## Run locally

### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API docs: http://127.0.0.1:8000/docs

### Frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

The frontend uses `/api` and Vite proxies it to the FastAPI server.

## Notes
FullCalendar is used for the appointment calendar. The backend is structured as a FastAPI REST API with Pydantic request/response models. SQLAlchemy/Alembic/PostgreSQL are intentionally not wired up yet, per the request to keep the database static for now.
