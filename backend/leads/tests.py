from django.test import TestCase
from rest_framework.test import APIClient

class EnquiryApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_health_endpoint(self):
        response = self.client.get("/api/health/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")

    def test_enquiry_requires_contact_consent(self):
        response = self.client.post("/api/enquiries/", {
            "name": "Test User",
            "phone": "+919000000000",
            "city": "Bengaluru",
            "email": "test@example.com",
            "concern": "Please share consultation availability",
            "preference": "Online (Video Call)",
            "consent_to_contact": False,
        }, format="json")
        self.assertEqual(response.status_code, 400)

    def test_enquiry_is_saved_with_consent(self):
        response = self.client.post("/api/enquiries/", {
            "name": "Test User",
            "phone": "+919000000000",
            "city": "Bengaluru",
            "email": "test@example.com",
            "concern": "Please share consultation availability",
            "preference": "Online (Video Call)",
            "consent_to_contact": True,
        }, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["name"], "Test User")
