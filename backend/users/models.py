from django.contrib.auth.models import AbstractUser
from django.db import models

from society.models import Society, Block, Flat


class User(AbstractUser):

    ROLE_CHOICES = (
        ('ADMIN', 'Admin'),
        ('RESIDENT', 'Resident'),
        ('GUARDIAN', 'Guardian'),
        ('VOLUNTEER', 'Volunteer'),
        ('SECURITY', 'Security'),
    )

    APPROVAL_STATUS = (
        ('PENDING', 'Pending'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='RESIDENT'
    )

    # Resident
    flat_number = models.CharField(
        max_length=20,
        blank=True,
        null=True
    )

    # Guardian
    resident_username = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    # Volunteer
    skills = models.CharField(
        max_length=200,
        blank=True,
        null=True
    )

    # Security
    shift = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )
    # Volunteer Availability
    is_available = models.BooleanField(
    default=True
)

    # --------------------------
    # DAY 5 ADDITIONS
    # --------------------------

    society = models.ForeignKey(
        Society,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    block = models.ForeignKey(
        Block,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    flat = models.ForeignKey(
        Flat,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    approval_status = models.CharField(
        max_length=20,
        choices=APPROVAL_STATUS,
        default="PENDING"
    )

    def __str__(self):
        return self.username


# ============================
# DEVICE MODEL FOR FCM TOKENS
# ============================

class Device(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="devices"
    )

    fcm_token = models.TextField(unique=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - Device"