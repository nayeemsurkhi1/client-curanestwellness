import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BACKEND = ROOT / "backend"
sys.path.insert(0, str(BACKEND))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

import django
django.setup()

from nicegui import ui
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from leads.models import ConsultationEnquiry

ui.colors(primary="#28634f", secondary="#e6f0e9", accent="#c58a55")

@ui.page("/")
def home():
    with ui.header().classes("items-center justify-between px-6"):
        ui.label("CuraNest Wellness").classes("text-xl font-bold")
        ui.button("Request consultation", on_click=lambda: ui.run_javascript("document.getElementById('consultation').scrollIntoView({behavior:'smooth'})")).props("flat color=white")
    with ui.column().classes("w-full items-center"):
        with ui.column().classes("w-full max-w-5xl px-5 py-10 gap-8"):
            with ui.card().classes("w-full p-8 md:p-12"):
                ui.label("WELLNESS • CARE • CONNECTION").classes("text-xs tracking-widest text-green-800")
                ui.label("Care that supports your wellness journey").classes("text-4xl md:text-5xl font-bold")
                ui.label("Explore wellness services and connect with our team for general information and consultation requests.").classes("text-lg text-gray-600 max-w-2xl")
                ui.button("Request a consultation", on_click=lambda: ui.run_javascript("document.getElementById('consultation').scrollIntoView({behavior:'smooth'})")).props("color=primary")
            ui.label("Our services").classes("text-2xl font-bold")
            with ui.grid(columns=2).classes("w-full"):
                for title, detail in [
                    ("Acupuncture", "Information about available acupuncture services."),
                    ("Hijama", "Ask the clinic about service details and suitability."),
                    ("Nutrition", "General nutrition consultation information."),
                    ("Emotional wellness", "Explore available emotional wellness support."),
                ]:
                    with ui.card().classes("p-5"):
                        ui.label(title).classes("text-lg font-semibold text-green-900")
                        ui.label(detail).classes("text-gray-600")
            with ui.card().classes("w-full p-6").props('id=consultation'):
                ui.label("Request a consultation").classes("text-2xl font-bold")
                ui.label("Share your contact details and the team can follow up. Do not enter sensitive medical records here.")
                name = ui.input("Full name").classes("w-full")
                phone = ui.input("Phone number").classes("w-full")
                city = ui.input("City").classes("w-full")
                email = ui.input("Email (optional)").classes("w-full")
                concern = ui.textarea("How can we help?").classes("w-full")
                preference = ui.select(["Online (Video Call)", "In-person"], value="Online (Video Call)", label="Consultation preference").classes("w-full")
                consent = ui.checkbox("I agree to be contacted about this enquiry.")
                status = ui.label().classes("text-sm")

                def submit():
                    if not name.value or not phone.value or not city.value or not concern.value:
                        status.set_text("Please complete name, phone, city and enquiry details.")
                        status.classes("text-red-700", remove="text-green-700")
                        return
                    if not consent.value:
                        status.set_text("Please provide consent before submitting.")
                        status.classes("text-red-700", remove="text-green-700")
                        return
                    if email.value:
                        try:
                            validate_email(email.value)
                        except ValidationError:
                            status.set_text("Please enter a valid email address.")
                            status.classes("text-red-700", remove="text-green-700")
                            return
                    try:
                        ConsultationEnquiry.objects.create(
                            name=name.value.strip(), phone=phone.value.strip(), city=city.value.strip(),
                            email=(email.value or "").strip(), concern=concern.value.strip(),
                            preference=preference.value, consent_to_contact=consent.value,
                        )
                        status.set_text("Thank you. Your demo enquiry has been saved.")
                        status.classes("text-green-700", remove="text-red-700")
                        name.value = phone.value = city.value = email.value = concern.value = ""
                        consent.value = False
                    except Exception:
                        status.set_text("Unable to save the enquiry. Please try again.")
                        status.classes("text-red-700", remove="text-green-700")

                ui.button("Submit enquiry", on_click=submit).props("color=primary")
            ui.label("CuraNest Wellness • General information only, not medical advice.").classes("text-xs text-gray-500")

ui.run(
    title="CuraNest Wellness Demo",
    host="0.0.0.0",
    port=int(os.getenv("PORT", "8080")),
    reload=False,
    show=False,
    storage_secret=os.getenv("NICEGUI_STORAGE_SECRET", "change-this-demo-secret"),
)
