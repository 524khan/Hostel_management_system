
from django.db import models


class Room(models.Model):
    room_id = models.AutoField(primary_key=True, db_column="ROOM_ID")
    status = models.CharField(max_length=20, db_column="STATUS")
    room_number = models.IntegerField(db_column="ROOM_NUMBER")
    floor_number = models.IntegerField(db_column="FLOOR_NUMBER")
    monthly_rent = models.DecimalField(
        max_digits=10, decimal_places=2,
        null=True, blank=True, db_column="MONTHLY_RENT"
    )

    class Meta:
        managed = False
        db_table = "ROOM"

    def __str__(self):
        return f"Room {self.room_number}"
