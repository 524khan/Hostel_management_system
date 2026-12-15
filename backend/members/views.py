
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Member
from .serializers import MemberSerializer
from accounts.permissions import IsAdminUser


class MemberViewSet(viewsets.ModelViewSet):
    serializer_class = MemberSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Admin can access all members
        if (
            user.is_superuser
            or user.groups.filter(name="Admin").exists()
        ):
            return Member.objects.all()

        # Member can access only their own record
        if user.groups.filter(name="Member").exists():
            from accounts.models import UserProfile

            profile = UserProfile.objects.filter(user=user).first()

            if profile and profile.member_id:
                return Member.objects.filter(
                    member_id=profile.member_id
                )

        return Member.objects.none()

    def get_permissions(self):
        if self.action in ["create", "destroy"]:
            return [IsAdminUser()]

        return [IsAuthenticated()]
