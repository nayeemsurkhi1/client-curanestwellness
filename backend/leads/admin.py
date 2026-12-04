from django.contrib import admin
from .models import ConsultationEnquiry

@admin.register(ConsultationEnquiry)
class ConsultationEnquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "city", "preference", "created_at")
    search_fields = ("name", "phone", "email", "city")
    list_filter = ("preference", "created_at")
    readonly_fields = ("created_at",)
