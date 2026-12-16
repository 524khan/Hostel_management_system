
from rest_framework.permissions import BasePermission


class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and (
                request.user.is_superuser
                or request.user.groups.filter(name="Admin").exists()
            )
        )


class IsAdminOrManager(BasePermission):
    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and (
                user.is_superuser
                or user.groups.filter(
                    name__in=["Admin", "Manager"]
                ).exists()
            )
        )


class IsAdminOrManagerOrMember(BasePermission):
    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and (
                user.is_superuser
                or user.groups.filter(
                    name__in=["Admin", "Manager", "Member"]
                ).exists()
            )
        )
class IsAdminOrManagerOrChef(BasePermission):
    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and (
                user.is_superuser
                or user.groups.filter(
                    name__in=["Admin", "Manager", "Chef"]
                ).exists()
            )
        )
    