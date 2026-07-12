from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import User
from .serializers import (
    RegisterSerializer,
    VerifyEmailSerializer,
    ResidentSerializer,
    ResidentApprovalSerializer,
)
from .permissions import IsAdmin


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


class AdminDashboardView(APIView):

    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request):
        return Response({
            "message": "Welcome Admin!",
            "user": request.user.username,
            "role": request.user.role
        })


class VerifyEmailView(APIView):

    def post(self, request):

        serializer = VerifyEmailSerializer(data=request.data)

        if serializer.is_valid():

            return Response({
                "success": True,
                "message": "Verification Email Sent (Mock)"
            })

        return Response(serializer.errors)


class ResidentDirectoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        residents = User.objects.filter(role="RESIDENT")

        serializer = ResidentSerializer(residents, many=True)

        return Response(serializer.data)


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