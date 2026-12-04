# CuraNest Wellness — Python-first Demo

CuraNest is being migrated to a Python-first web application. The interactive demo UI is written in Python with NiceGUI; Django handles enquiry persistence and administration; FastAPI provides a separate optional FAQ assistant.

## Stack
- **UI:** NiceGUI (Python components; no hand-authored frontend HTML/CSS/JavaScript)
- **Application/data:** Django + Django REST Framework
- **AI service:** FastAPI with optional server-side OpenAI integration
- **Local database:** SQLite
- **Container:** Docker
- **Cloud target:** Azure Container Apps (requires an Azure subscription and deployment configuration)

Browsers still render web interfaces through HTML/CSS internally. NiceGUI means you author the interface in Python rather than maintaining separate HTML/CSS/JavaScript files.

## Run the demo locally

Python 3.11+ is recommended.

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp backend/.env.example backend/.env
python manage.py migrate
python demo_app.py
```

Open http://127.0.0.1:8080.

The demo form saves test enquiries to the Django SQLite database. Do not enter real patient/health information.

## Run with Docker

```bash
docker build -t curanest-demo .
docker run --rm -p 8080:8080 -v curanest-data:/data \
  -e DJANGO_SECRET_KEY="replace-with-a-long-random-secret" \
  -e NICEGUI_STORAGE_SECRET="replace-with-another-long-random-secret" \
  curanest-demo
```

Open http://127.0.0.1:8080.

## Other services
- Django health: `GET /api/health/`
- Django enquiries: `POST /api/enquiries/`
- Django administration: `/admin/` (create a superuser with `python manage.py createsuperuser`)
- FastAPI AI assistant: `uvicorn ai_service.main:app --app-dir backend --host 0.0.0.0 --port 8001`

## Public demo URL

GitHub Pages cannot execute Python applications. The requested path `https://nayeemsurkhi1.github.io/client-curanestwellness/demo` can only serve static content; it cannot host this live NiceGUI/Django app. The Python app must first be deployed to a Python-capable host such as Azure Container Apps. After deployment, the GitHub Pages `/demo` page can link or redirect to that hosted app; the browser address will change to the hosted app URL unless a separately configured proxy/custom domain is used.

No cloud resources have been provisioned and this branch is not yet publicly deployed. Azure subscription access, resource configuration and production secrets are still required.

## Safety and production status

This is a demo scaffold, not a production healthcare platform. Before public use, configure HTTPS, secure secrets, authentication and role-based authorization, database backups, retention/consent controls, monitoring, automated tests and a managed production database. The FAQ assistant must not diagnose, interpret medical records or recommend treatment. Never send personal health information to an AI provider.
