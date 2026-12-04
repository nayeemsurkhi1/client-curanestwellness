# CuraNest Python Backend

This branch adds a separate Python backend while keeping the existing HTML/CSS/JavaScript website intact.

## Architecture

- **Django + Django REST Framework**: consultation enquiry API, validation, SQLite development storage and Django admin.
- **FastAPI AI service**: isolated general-information FAQ assistant. It must not diagnose, interpret medical records or recommend treatment.
- **Azure-ready configuration**: environment-based settings and separate ASGI/WSGI entry points. Azure deployment resources and production secrets still need to be configured.

## Local setup

Use Python 3.11 or newer.

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

Django endpoints:

- `GET /api/health/`
- `POST /api/enquiries/`

Example enquiry body:

```json
{
  "name": "Test User",
  "phone": "+919000000000",
  "city": "Bengaluru",
  "email": "test@example.com",
  "concern": "Please share consultation availability",
  "preference": "Online (Video Call)",
  "consent_to_contact": true
}
```

Run the FastAPI assistant in a second terminal:

```bash
cd backend
uvicorn ai_service.main:app --reload --port 8001
```

FastAPI endpoints:

- `GET /health`
- `POST /assistant/ask`

The OpenAI API key is optional for local setup and must remain server-side. The assistant receives only the submitted general question and public FAQ context; never pass consultation form data or personal health information to it.

## Production checklist

- Replace the development secret and set `DJANGO_DEBUG=false`.
- Configure Azure App Service (or another approved Azure hosting service), managed database, HTTPS, allowed hosts and CORS origins.
- Use Azure Key Vault or an approved secret manager for credentials.
- Add authentication and role-based access before exposing enquiry records or Django admin publicly.
- Configure retention, privacy notice, consent and secure backups for enquiry data.
- Add automated tests, logging, monitoring, rate limiting and a production database.
- Configure frontend API URLs and connect the existing consultation form only after backend deployment and end-to-end testing.

This is a starter implementation branch. It is not yet deployed, production-hardened or connected to the live public website.
