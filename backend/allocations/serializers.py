
from rest_framework import serializers
from .models import RoomAllocation


class RoomAllocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomAllocation
        fields = "__all__"
        read_only_fields = ["allocation_id"]
