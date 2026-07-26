from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

from .models import User, Device
from .serializers import (
    RegisterSerializer,
    VerifyEmailSerializer,
    ResidentSerializer,
    ResidentApprovalSerializer,
    VolunteerAvailabilitySerializer,
)

from .permissions import IsAdmin
from firebase.send_notification import send_push_notification


# ==========================================
# REGISTER API
# ==========================================

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

# ==========================================
# ADMIN DASHBOARD
# ==========================================

class AdminDashboardView(APIView):

    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):

        return Response({
            "message": "Welcome Admin!",
            "user": request.user.username,
            "role": request.user.role
        })


# ==========================================
# VERIFY EMAIL
# ==========================================

class VerifyEmailView(APIView):

    def post(self, request):

        serializer = VerifyEmailSerializer(data=request.data)

        if serializer.is_valid():

            return Response({
                "success": True,
                "message": "Verification Email Sent (Mock)"
            })

        return Response(serializer.errors)


# ==========================================
# RESIDENT DIRECTORY
# ==========================================

class ResidentDirectoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        residents = User.objects.filter(role="RESIDENT")

        serializer = ResidentSerializer(residents, many=True)

        return Response(serializer.data)


# ==========================================
# RESIDENT APPROVAL
# ==========================================

class ResidentApprovalView(APIView):

    permission_classes = [IsAuthenticated, IsAdmin]

    def patch(self, request, pk):

        user = User.objects.get(pk=pk)

        serializer = ResidentApprovalSerializer(
            user,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(serializer.errors)


# ==========================================
# SAVE FCM TOKEN
# ==========================================

class SaveFCMTokenAPIView(APIView):

    permission_classes = []

    def post(self, request):

        token = request.data.get("fcm_token")

        if not token:

            return Response(
                {
                    "success": False,
                    "message": "FCM Token is required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Temporary user for testing
        user = User.objects.get(id=2)

        Device.objects.update_or_create(
            user=user,
            defaults={
                "fcm_token": token
            }
        )

        return Response(
            {
                "success": True,
                "message": "FCM Token saved successfully."
            },
            status=status.HTTP_200_OK
        )


# ==========================================
# SEND TEST NOTIFICATION
# ==========================================

class SendNotificationAPIView(APIView):

    permission_classes = []

    def post(self, request):

        try:

            device = Device.objects.get(user_id=2)

            response = send_push_notification(
                token=device.fcm_token,
                title="CareConnect",
                body="🎉 Congratulations! Push notifications are working!"
            )

            return Response(
                {
                    "success": True,
                    "firebase_response": response
                },
                status=status.HTTP_200_OK
            )

        except Device.DoesNotExist:

            return Response(
                {
                    "success": False,
                    "message": "Device not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        except Exception as e:

            return Response(
                {
                    "success": False,
                    "message": str(e)
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        # ==========================================
# VOLUNTEER AVAILABILITY API
# ==========================================



# ==========================================
# VOLUNTEER AVAILABILITY API
# ==========================================

from rest_framework.permissions import AllowAny


class VolunteerAvailabilityAPIView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):

        try:
            # Temporary volunteer for testing
            volunteer = User.objects.get(id=7)

            serializer = VolunteerAvailabilitySerializer(volunteer)

            return Response(serializer.data)

        except User.DoesNotExist:

            return Response(
                {
                    "success": False,
                    "message": "Volunteer not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

    def patch(self, request):

        try:
            # Temporary volunteer for testing
            volunteer = User.objects.get(id=7)

            serializer = VolunteerAvailabilitySerializer(
                volunteer,
                data=request.data,
                partial=True
            )

            if serializer.is_valid():

                serializer.save()

                return Response(
                    {
                        "success": True,
                        "message": "Volunteer availability updated successfully.",
                        "data": serializer.data
                    },
                    status=status.HTTP_200_OK
                )

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        except User.DoesNotExist:

            return Response(
                {
                    "success": False,
                    "message": "Volunteer not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )