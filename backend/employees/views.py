
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Employee
from .serializers import EmployeeSerializer
from accounts.permissions import IsAdminUser


class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Admin can access all employees
        if (
            user.is_superuser
            or user.groups.filter(name="Admin").exists()
        ):
            return Employee.objects.all()

        # Manager and Chef can access only their own record
        if user.groups.filter(name="Manager").exists():
            from accounts.models import UserProfile

            profile = UserProfile.objects.filter(
                user=user
            ).first()

            if profile and profile.employee_id:
                return Employee.objects.filter(
                    employee_id=profile.employee_id
                )

        # Other users cannot access employee records
        return Employee.objects.none()

    def get_permissions(self):
        if self.action in ["create", "destroy"]:
            return [IsAdminUser()]

        return [IsAuthenticated()]
