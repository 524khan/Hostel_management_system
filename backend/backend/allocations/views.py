from rest_framework import viewsets
from .models import RoomAllocation
from .serializers import RoomAllocationSerializer
from rest_framework.permissions import IsAuthenticated
from accounts.permissions import IsAdminOrManager

class RoomAllocationViewSet(viewsets.ModelViewSet):

    queryset = RoomAllocation.objects.all()
    serializer_class = RoomAllocationSerializer
    def get_queryset(self):
        user = self.request.user

        # Admin and Manager can see all allocations
        if (
            user.is_superuser
            or user.groups.filter(
                name__in=["Admin", "Manager"]
            ).exists()
        ):
            return RoomAllocation.objects.all()

        # Member can see only their own allocations
        if user.groups.filter(name="Member").exists():
            from accounts.models import UserProfile

            profile = UserProfile.objects.filter(
                user=user
            ).first()

            if profile and profile.member_id:
                return RoomAllocation.objects.filter(
                    member_id=profile.member_id
                )

        return RoomAllocation.objects.none()

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [IsAuthenticated()]

        return [IsAdminOrManager()]