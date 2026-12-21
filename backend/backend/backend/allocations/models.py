
from django.db import models
from members.models import Member
from rooms.models import Room


class RoomAllocation(models.Model):
    allocation_id = models.AutoField(primary_key=True, db_column="ALLOCATION_ID")
    status = models.CharField(max_length=20, db_column="STATUS")
    check_in_date = models.DateField(db_column="CHECK_IN_DATE")
    check_out_date = models.DateField(db_column="CHECK_OUT_DATE")

    room = models.ForeignKey(
        Room,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="ROOM_ID",
        related_name="allocations"
    )

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="MEMBER_ID",
        related_name="room_allocations"
    )

    class Meta:
        managed = False
        db_table = "ROOM_ALLOCATION"

    def __str__(self):
        return f"Allocation {self.allocation_id}"
