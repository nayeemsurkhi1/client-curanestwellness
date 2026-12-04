from django.urls import path
from .views import ConsultationEnquiryCreateView

urlpatterns = [
    path("enquiries/", ConsultationEnquiryCreateView.as_view(), name="create-enquiry"),
]
