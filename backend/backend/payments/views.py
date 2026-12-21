from rest_framework.permissions import IsAuthenticated
from accounts.permissions import (
    IsAdminOrManager,
    IsAdminOrManagerOrMember,
)
from rest_framework import viewsets
from .models import Payment
from .serializers import PaymentSerializer


class PaymentViewSet(viewsets.ModelViewSet):

    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
   
    def get_queryset(self):
        user = self.request.user

        # Admin and Manager can access all payments
        if (
            user.is_superuser
            or user.groups.filter(
                name__in=["Admin", "Manager"]
            ).exists()
        ):
            return Payment.objects.all()

        # Member can access only their own payments
        if user.groups.filter(name="Member").exists():
            from accounts.models import UserProfile

            profile = UserProfile.objects.filter(
                user=user
            ).first()

            if profile and profile.member_id:
                return Payment.objects.filter(
                    member_id=profile.member_id
                )

        # Other users cannot access payment records
        return Payment.objects.none()

    def get_permissions(self):
     if self.action in ["list", "retrieve"]:
        return [IsAuthenticated(), IsAdminOrManagerOrMember()]

     return [IsAdminOrManager()]