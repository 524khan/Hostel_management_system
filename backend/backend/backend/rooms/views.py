from rest_framework import viewsets
from .models import Room
from .serializers import RoomSerializer
from rest_framework.permissions import IsAuthenticated
from accounts.permissions import IsAdminOrManager

class RoomViewSet(viewsets.ModelViewSet):

    queryset = Room.objects.all()
    serializer_class = RoomSerializer
    def get_permissions(self):
      if self.action in ["list", "retrieve"]:
        return [IsAuthenticated()]

      return [IsAdminOrManager()]