from rest_framework import viewsets
from .models import RoomAllocation
from .serializers import RoomAllocationSerializer


class RoomAllocationViewSet(viewsets.ModelViewSet):

    queryset = RoomAllocation.objects.all()
    serializer_class = RoomAllocationSerializer