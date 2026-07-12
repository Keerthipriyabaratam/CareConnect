from django.urls import path

from .views import (
    RegisterView,
    AdminDashboardView,
    VerifyEmailView,
    ResidentDirectoryView,
    ResidentApprovalView,
)

urlpatterns = [

    path(
        "register/",
        RegisterView.as_view(),
    ),

    path(
        "admin-dashboard/",
        AdminDashboardView.as_view(),
    ),

    path(
        "verify-email/",
        VerifyEmailView.as_view(),
    ),

    path(
        "residents/",
        ResidentDirectoryView.as_view(),
    ),

    path(
        "resident/<int:pk>/approve/",
        ResidentApprovalView.as_view(),
    ),

]