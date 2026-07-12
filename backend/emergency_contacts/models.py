from django.db import models
from users.models import User


class EmergencyContact(models.Model):

    CONTACT_TYPE = (
        ("PRIMARY", "Primary Guardian"),
        ("SECONDARY", "Secondary Guardian"),
        ("OTHER", "Other Contact"),
    )

    resident = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="emergency_contacts"
    )

    name = models.CharField(max_length=100)

    relationship = models.CharField(max_length=50)

    phone_number = models.CharField(max_length=15)

    contact_type = models.CharField(
        max_length=20,
        choices=CONTACT_TYPE,
        default="OTHER"
    )

    verified = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.contact_type})"