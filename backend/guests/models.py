
from django.db import models
from rooms.models import Room


class Guest(models.Model):
    guest_id = models.AutoField(primary_key=True, db_column="GUEST_ID")
    first_name = models.CharField(max_length=20, db_column="FIRST_NAME")
    last_name = models.CharField(max_length=20, db_column="LAST_NAME")
    phone = models.CharField(max_length=15, unique=True, null=True, blank=True, db_column="PHONE")

    room = models.ForeignKey(
        Room,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="ROOM_ID",
        related_name="guests"
    )

    exit_date = models.DateField(db_column="EXIT_DATE")
    enter_date = models.DateField(db_column="ENTER_DATE")

    class Meta:
        managed = False
        db_table = "GUEST"

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
