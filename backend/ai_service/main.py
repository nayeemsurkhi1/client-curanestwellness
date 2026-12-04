import os
from typing import Literal
from fastapi import FastAPI
from pydantic import BaseModel, Field
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="CuraNest Wellness Information Assistant",
    version="1.0.0",
    description="A limited FAQ assistant for general clinic information. It does not diagnose or recommend treatment.",
)

class AssistantRequest(BaseModel):
    question: str = Field(min_length=3, max_length=1000)
    topic: Literal["services", "booking", "general"] = "general"

class AssistantResponse(BaseModel):
    answer: str
    source: str
    disclaimer: str = "This assistant provides general clinic information only, not medical advice or diagnosis."

FAQ_CONTEXT = """
CuraNest offers general information about its wellness services, consultation booking,
clinic contact options and published website content. Users should contact the clinic
directly for current availability, fees and service suitability. Medical diagnosis,
treatment recommendations, medication changes and emergency advice are out of scope.
"""

@app.get("/health")
def health():
    return {"status": "ok", "service": "curanest-ai-assistant"}

@app.post("/assistant/ask", response_model=AssistantResponse)
def ask_assistant(payload: AssistantRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return AssistantResponse(
            answer="The information assistant is not configured yet. Please contact CuraNest directly for accurate service and booking information.",
            source="safe-fallback",
        )

    # The service intentionally sends only the user's general question and public FAQ context.
    # Do not submit names, phone numbers, email addresses, medical records or consultation form data.
    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    completion = client.chat.completions.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4.1-mini"),
        temperature=0.2,
        messages=[
            {"role": "system", "content": (
                "You are a cautious website FAQ assistant. Answer only general questions "
                "about clinic services, booking and public information using this context: "
                + FAQ_CONTEXT
                + " Do not diagnose, triage symptoms, recommend treatments, interpret tests, "
                "or advise medication changes. If asked medical questions, direct the person "
                "to a qualified healthcare professional. Never claim a service is clinically effective."
            )},
            {"role": "user", "content": payload.question},
        ],
    )
    answer = completion.choices[0].message.content or "Please contact CuraNest directly for assistance."
    return AssistantResponse(answer=answer, source="openai-api")
