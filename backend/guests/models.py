from django.db import models
from rooms.models import Room


class Guest(models.Model):

    guest_id = models.AutoField(
        primary_key=True
    )

    first_name = models.CharField(
        max_length=20
    )

    last_name = models.CharField(
        max_length=20
    )

    phone = models.DecimalField(
        max_digits=15,
        decimal_places=0,
        null=True,
        blank=True
    )

    room = models.ForeignKey(
        Room,
        on_delete=models.DO_NOTHING,
        db_column='ROOM_ID',
        null=True,
        blank=True
    )

    exit_date = models.DateField()

    enter_date = models.DateField()

    class Meta:
        managed = False
        db_table = 'GUEST'

    def __str__(self):
        return f"{self.first_name} {self.last_name}"