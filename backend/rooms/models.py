from django.db import models
from members.models import Member


class Room(models.Model):

    room_id = models.AutoField(primary_key=True)

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        db_column='MEMBER_ID',
        null=True,
        blank=True
    )

    status = models.CharField(max_length=20)

    room_number = models.IntegerField()

    floor_number = models.IntegerField()

    monthly_rent = models.CharField(
        max_length=10,
        null=True,
        blank=True
    )

    class Meta:
        managed = False
        db_table = 'ROOM'

    def __str__(self):
        return str(self.room_number)