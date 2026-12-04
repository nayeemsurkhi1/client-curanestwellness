from django.shortcuts import render

def home(request):
    services = [
        ("Acupuncture", "Traditional wellness service information and consultation booking."),
        ("Hijama", "Learn about the service and ask the clinic about suitability."),
        ("Nutrition", "General nutrition consultation information."),
        ("Emotional Wellness", "Explore available emotional wellness support."),
    ]
    return render(request, "website/home.html", {"services": services})
