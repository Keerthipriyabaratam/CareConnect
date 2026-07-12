from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    EmergencyContactViewSet,
    VerifyOTPView,
)

router = DefaultRouter()
router.register(
    "emergency-contacts",
    EmergencyContactViewSet,
)

urlpatterns = [

    path("", include(router.urls)),

    path(
        "verify-otp/",
        VerifyOTPView.as_view(),
        name="verify-otp",
    ),

]