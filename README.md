# CURANEST Wellness — Full-Stack Python & AI Enhancement

A separate backend enhancement branch for the existing CURANEST Wellness website. The original HTML/CSS/JavaScript front end is preserved; this branch adds a Python backend architecture intended to support enquiry processing, structured data validation and a guarded AI information assistant.

## Technology stack

- **Backend:** Python, Django, Django REST Framework
- **AI service:** FastAPI with optional OpenAI API integration
- **Data:** SQLite for local development; production database to be configured
- **Cloud target:** Microsoft Azure deployment-ready configuration (deployment not yet provisioned)
- **Existing frontend:** HTML5, CSS3 and JavaScript

## Architecture

- Django owns consultation enquiry validation, persistence and admin workflows.
- FastAPI runs as a separate service for general public-information FAQs.
- The AI assistant is explicitly limited to website information. It must not diagnose, interpret medical records, recommend treatment or advise medication changes.
- The OpenAI API key is server-side only. Personal enquiry details and health information must not be sent to the AI provider.

## Backend setup

See [backend/README.md](backend/README.md) for installation, environment variables, API routes and the Azure production checklist.

## Current status

- Existing website front end remains unchanged.
- Django API and enquiry model are scaffolded.
- FastAPI FAQ assistant service is scaffolded.
- Local setup and API examples are documented.
- Azure resources, production database, authentication, privacy controls, automated tests and frontend-to-backend integration remain to be configured and tested.

This branch is a development implementation, not a deployed production service. Do not use real client or patient information until security, privacy, consent, access controls and operational safeguards have been reviewed.
