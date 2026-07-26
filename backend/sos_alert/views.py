from django.utils import timezone

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from users.models import User
from notification_center.models import Notification

# If you have Device model

from .models import (
    EmergencyCategory,
    SOSAlert,
    ResponseTimeWindow,
)

from .serializers import (
    EmergencyCategorySerializer,
    SOSAlertSerializer,
    ResponseTimeWindowSerializer,
)


class EmergencyCategoryViewSet(viewsets.ModelViewSet):
    queryset = EmergencyCategory.objects.all()
    serializer_class = EmergencyCategorySerializer
    permission_classes = [AllowAny]


class ResponseTimeWindowViewSet(viewsets.ModelViewSet):
    queryset = ResponseTimeWindow.objects.all()
    serializer_class = ResponseTimeWindowSerializer
    permission_classes = [AllowAny]


class SOSAlertViewSet(viewsets.ModelViewSet):
    queryset = SOSAlert.objects.all()
    serializer_class = SOSAlertSerializer
    permission_classes = [AllowAny]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def create(self, request, *args, **kwargs):

        print("========== REQUEST DATA ==========")
        print(request.data)

        serializer = self.get_serializer(data=request.data)

        if not serializer.is_valid():
            print("========== SERIALIZER ERRORS ==========")
            print(serializer.errors)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST,
            )

        sos = serializer.save()

        guardians = User.objects.filter(role="GUARDIAN")
        security_staff = User.objects.filter(role="SECURITY")
        volunteers = User.objects.filter(
            role="VOLUNTEER",
            is_available=True,
        )

        print("========== AVAILABLE VOLUNTEERS ==========")
        print(
            list(
                volunteers.values(
                    "id",
                    "username",
                    "is_available",
                )
            )
        )

        recipients = (
            list(guardians)
            + list(security_staff)
            + list(volunteers)
        )

        for recipient in recipients:

            notification = Notification.objects.create(
                receiver=recipient,
                title="🚨 New SOS Alert",
                message=(
                    f"{sos.resident.username} has triggered an SOS.\n"
                    f"Category: {sos.category.name}\n"
                    f"Message: {sos.message}"
                ),
                notification_type="SOS",
            )

            notification.delivery_status = "DELIVERED"
            notification.save()

        return Response(
            {
                "message": "SOS Alert created successfully",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=["patch"])
    def update_status(self, request, pk=None):

        sos = self.get_object()

        new_status = request.data.get("status")

        valid_statuses = [
            "PENDING",
            "ACCEPTED",
            "REJECTED",
            "IN_PROGRESS",
            "RESOLVED",
        ]

        if new_status not in valid_statuses:
            return Response(
                {
                    "error": "Invalid status",
                    "allowed_statuses": valid_statuses,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        sos.status = new_status

        if (
            new_status in [
                "ACCEPTED",
                "IN_PROGRESS",
                "RESOLVED",
            ]
            and sos.responded_at is None
        ):
            sos.responded_at = timezone.now()

        sos.save()

        serializer = self.get_serializer(sos)

        return Response(
            {
                "message": "Incident updated successfully",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )
        @action(detail=True, methods=["patch"])
        def attach_message(self, request, pk=None):

         sos = self.get_object()

        if "message" in request.data:
            sos.message = request.data.get("message")

        if "voice_message" in request.FILES:
            sos.voice_message = request.FILES["voice_message"]

        sos.save()

        serializer = self.get_serializer(sos)

        return Response(
            {
                "message": "Message attached successfully",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @action(detail=True, methods=["patch"])
    def guardian_response(self, request, pk=None):

        sos = self.get_object()

        new_status = request.data.get("status")

        valid_statuses = [
            "PENDING",
            "ACCEPTED",
            "REJECTED",
            "IN_PROGRESS",
            "RESOLVED",
        ]

        if new_status not in valid_statuses:
            return Response(
                {
                    "error": "Invalid status",
                    "allowed_statuses": valid_statuses,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        sos.status = new_status

        if (
            new_status in [
                "ACCEPTED",
                "IN_PROGRESS",
                "RESOLVED",
            ]
            and sos.responded_at is None
        ):
            sos.responded_at = timezone.now()

        sos.save()

        serializer = self.get_serializer(sos)

        return Response(
            {
                "message": "Guardian response updated successfully",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class DashboardViewSet(viewsets.ViewSet):
    permission_classes = [AllowAny]

    def list(self, request):

        total_alerts = SOSAlert.objects.count()

        pending = SOSAlert.objects.filter(
            status="PENDING"
        ).count()

        accepted = SOSAlert.objects.filter(
            status="ACCEPTED"
        ).count()

        in_progress = SOSAlert.objects.filter(
            status="IN_PROGRESS"
        ).count()

        resolved = SOSAlert.objects.filter(
            status="RESOLVED"
        ).count()

        responded = SOSAlert.objects.filter(
            responded_at__isnull=False
        ).count()

        return Response(
            {
                "total_alerts": total_alerts,
                "pending": pending,
                "accepted": accepted,
                "in_progress": in_progress,
                "resolved": resolved,
                "responded_alerts": responded,
            },
            status=status.HTTP_200_OK,
        )