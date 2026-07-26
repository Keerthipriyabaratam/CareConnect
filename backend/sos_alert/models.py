from django.db import models
from users.models import User


class EmergencyCategory(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class SOSAlert(models.Model):

    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("ACCEPTED", "Accepted"),
        ("REJECTED", "Rejected"),
        ("IN_PROGRESS", "In Progress"),
        ("RESOLVED", "Resolved"),
    ]

    resident = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    category = models.ForeignKey(
        EmergencyCategory,
        on_delete=models.CASCADE
    )

    message = models.TextField()

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6
    )

    address = models.TextField(
        blank=True,
        null=True
    )

    voice_message = models.FileField(
        upload_to="voice_messages/",
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PENDING"
    )

    # Stores the time when someone first responds to the SOS
    responded_at = models.DateTimeField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.resident.username} - {self.category.name}"


class ResponseTimeWindow(models.Model):
    response_time = models.PositiveIntegerField(
        default=5,
        help_text="Response time in minutes"
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.response_time} Minutes"


class EscalationLog(models.Model):

    sos_alert = models.ForeignKey(
        SOSAlert,
        on_delete=models.CASCADE
    )

    action = models.CharField(
        max_length=200
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.sos_alert.id} - {self.action}"