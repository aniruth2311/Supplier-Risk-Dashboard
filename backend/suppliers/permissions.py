from rest_framework.permissions import BasePermission


class IsAdminUserRole(BasePermission):

    def has_permission(self, request, view):

        user_role = request.headers.get("Role")

        return user_role == "ADMIN"