from django.db import models
from rooms.models import Room
from members.models import Member


class RoomAllocation(models.Model):

    allocation_id = models.AutoField(
        primary_key=True
    )

    status = models.CharField(
        max_length=20
    )

    check_in_date = models.DateField()

    check_out_date = models.DateField()

    room = models.ForeignKey(
        Room,
        on_delete=models.DO_NOTHING,
        db_column='ROOM_ID',
        null=True,
        blank=True
    )

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        db_column='MEMBER_ID',
        null=True,
        blank=True
    )

    class Meta:
        managed = False
        db_table = 'ROOM_ALLOCATION'

    def __str__(self):
        return str(self.allocation_id)