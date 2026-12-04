from rest_framework import serializers
from .models import ConsultationEnquiry

class ConsultationEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ConsultationEnquiry
        fields = [
            "id", "name", "phone", "city", "email", "concern",
            "preference", "consent_to_contact", "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_phone(self, value):
        cleaned = "".join(ch for ch in value if ch.isdigit() or ch == "+")
        if len(cleaned.replace("+", "")) < 8:
            raise serializers.ValidationError("Enter a valid contact number.")
        return value

    def validate_consent_to_contact(self, value):
        if not value:
            raise serializers.ValidationError("Consent is required before submitting an enquiry.")
        return value
