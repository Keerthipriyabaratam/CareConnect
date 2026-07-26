from django.db import models
from users.models import User


class Notification(models.Model):

    NOTIFICATION_TYPES = [
        ("SOS", "SOS Alert"),
        ("INFO", "Information"),
        ("WARNING", "Warning"),
    ]

    DELIVERY_STATUS = [
        ("PENDING", "Pending"),
        ("DELIVERED", "Delivered"),
        ("FAILED", "Failed"),
    ]

    receiver = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    title = models.CharField(max_length=255)

    message = models.TextField()

    notification_type = models.CharField(
        max_length=20,
        choices=NOTIFICATION_TYPES,
        default="INFO"
    )

    # NEW FIELD
    delivery_status = models.CharField(
        max_length=20,
        choices=DELIVERY_STATUS,
        default="PENDING"
    )

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.receiver.username} - {self.title}"