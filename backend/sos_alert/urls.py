from rest_framework.routers import DefaultRouter
from .views import (
    EmergencyCategoryViewSet,
    SOSAlertViewSet,
    ResponseTimeWindowViewSet,
    DashboardViewSet,
)

router = DefaultRouter()

router.register(r'categories', EmergencyCategoryViewSet)
router.register(r'sos-alerts', SOSAlertViewSet)
router.register(r'response-time', ResponseTimeWindowViewSet)
router.register(r'dashboard', DashboardViewSet, basename='dashboard')

urlpatterns = router.urls