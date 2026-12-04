# CuraNest Wellness — Python, Django & AI Platform

CuraNest is being reworked as a Python-first web application. The former static HTML/CSS/JavaScript website files are removed from this feature branch. The browser interface is now served by Django templates, with page routing and application logic in Python.

## Technology
- Python 3.11+
- Django and Django REST Framework
- FastAPI for a separate AI FAQ service
- Optional OpenAI API integration (server-side key only)
- SQLite for local development; PostgreSQL recommended for production
- Microsoft Azure as the intended cloud hosting platform

## Run locally

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp backend/.env.example backend/.env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open http://127.0.0.1:8000.

## Services
- Django website: `GET /`
- Django health: `GET /api/health/`
- Consultation enquiries: `POST /api/enquiries/`
- Django staff administration: `/admin/`
- FastAPI AI service: `uvicorn ai_service.main:app --app-dir backend --reload --port 8001`
- FastAPI health: `GET /health`
- AI FAQ: `POST /assistant/ask`

See [backend/README.md](backend/README.md) for details.

## Migration status
The old static HTML/CSS/JavaScript website files are removed from this feature branch; the main branch remains unchanged. The Django homepage is a starter page, not a full recreation of all former website pages. Original page content, form behaviour, assets and workflows still need migration and validation. Azure resources, PostgreSQL, authentication, privacy controls, automated tests, monitoring and deployment are not yet configured.

The AI assistant is limited to general public website information. It must not diagnose, triage symptoms, interpret patient records or recommend treatment. Do not send personal or health information to the model provider.
