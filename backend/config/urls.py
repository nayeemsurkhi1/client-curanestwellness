from django.contrib import admin
from django.urls import include, path
from django.http import JsonResponse
from website.views import home

def health(request):
    return JsonResponse({"status": "ok", "service": "curanest-django"})

urlpatterns = [
    path("", home, name="home"),
    path("admin/", admin.site.urls),
    path("api/health/", health, name="health"),
    path("api/", include("leads.urls")),
]
