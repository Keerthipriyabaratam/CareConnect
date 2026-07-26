from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from .models import Notification
from .serializers import NotificationSerializer
from users.models import User


class NotificationListAPIView(APIView):

    # Allow access without JWT authentication (for development)
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        try:
            # Temporary test user
            user = User.objects.get(username="guardian1")

            notifications = Notification.objects.filter(
                receiver=user
            ).order_by("-created_at")

            serializer = NotificationSerializer(
                notifications,
                many=True
            )

            return Response(serializer.data)

        except User.DoesNotExist:
            return Response(
                {
                    "success": False,
                    "message": "Test user not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )


class MarkNotificationReadAPIView(APIView):

    # Allow access without JWT authentication (for development)
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request, notification_id):
        try:
            notification = Notification.objects.get(id=notification_id)

            notification.is_read = True
            notification.save()

            return Response(
                {
                    "success": True,
                    "message": "Notification marked as read."
                },
                status=status.HTTP_200_OK
            )

        except Notification.DoesNotExist:
            return Response(
                {
                    "success": False,
                    "message": "Notification not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )