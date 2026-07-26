from django.urls import path

from .views import (
    NotificationListAPIView,
    MarkNotificationReadAPIView,
)

urlpatterns = [

    path(
        "notifications/",
        NotificationListAPIView.as_view(),
    ),

    path(
        "notifications/<int:notification_id>/read/",
        MarkNotificationReadAPIView.as_view(),
    ),

]