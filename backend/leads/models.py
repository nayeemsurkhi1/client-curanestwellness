from django.db import models

class ConsultationEnquiry(models.Model):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=24)
    city = models.CharField(max_length=100)
    email = models.EmailField(blank=True)
    concern = models.CharField(max_length=500)
    preference = models.CharField(max_length=40)
    consent_to_contact = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} — {self.created_at:%Y-%m-%d}"
