from rest_framework.permissions import BasePermission


class IsResident(BasePermission):

    def has_permission(self, request, view):

        return request.user.is_authenticated