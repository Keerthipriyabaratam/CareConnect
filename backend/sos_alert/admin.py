from django.contrib import admin
from .models import (
    EmergencyCategory,
    SOSAlert,
    ResponseTimeWindow,
    EscalationLog,
)

admin.site.register(EmergencyCategory)
admin.site.register(SOSAlert)
admin.site.register(ResponseTimeWindow)
admin.site.register(EscalationLog)