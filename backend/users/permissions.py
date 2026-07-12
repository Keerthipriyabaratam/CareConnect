from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "ADMIN"


class IsResident(BasePermission):

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "RESIDENT"


class IsGuardian(BasePermission):

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "GUARDIAN"


class IsVolunteer(BasePermission):

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "VOLUNTEER"


class IsSecurity(BasePermission):

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == "SECURITY"