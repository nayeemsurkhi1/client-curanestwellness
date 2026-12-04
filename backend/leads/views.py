from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import ConsultationEnquiry
from .serializers import ConsultationEnquirySerializer

class ConsultationEnquiryCreateView(generics.CreateAPIView):
    queryset = ConsultationEnquiry.objects.all()
    serializer_class = ConsultationEnquirySerializer
    permission_classes = [AllowAny]
