from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from .models import EmergencyContact
from .serializers import EmergencyContactSerializer


class EmergencyContactViewSet(viewsets.ModelViewSet):

    queryset = EmergencyContact.objects.all()
    serializer_class = EmergencyContactSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=True, methods=["post"])
    def verify(self, request, pk=None):

        contact = self.get_object()

        contact.verified = True
        contact.save()

        return Response(
            {
                "success": True,
                "message": "Emergency Contact Verified Successfully",
            },
            status=status.HTTP_200_OK,
        )


class VerifyOTPView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        otp = request.data.get("otp")

        if otp == "123456":

            return Response(
                {
                    "success": True,
                    "message": "OTP Verified Successfully",
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            {
                "success": False,
                "message": "Invalid OTP",
            },
            status=status.HTTP_400_BAD_REQUEST,
        )