from rest_framework import viewsets
from .models import Complaint
from .serializers import ComplaintSerializer
from rest_framework.permissions import IsAuthenticated
from accounts.permissions import IsAdminOrManager

class ComplaintViewSet(viewsets.ModelViewSet):
    serializer_class = ComplaintSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if (
            user.is_superuser
            or user.groups.filter(name__in=["Admin", "Manager"]).exists()
        ):
            return Complaint.objects.all()

        if user.groups.filter(name="Member").exists():
            from accounts.models import UserProfile

            profile = UserProfile.objects.filter(user=user).first()

            if profile and profile.member_id:
                return Complaint.objects.filter(
                    member_id=profile.member_id
                )

        return Complaint.objects.none()

    def get_permissions(self):
        if self.action in ["list", "retrieve", "create"]:
            return [IsAuthenticated()]

        return [IsAdminOrManager()]