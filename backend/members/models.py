
from django.db import models


class Member(models.Model):
    member_id = models.AutoField(primary_key=True, db_column="MEMBER_ID")
    first_name = models.CharField(max_length=20, db_column="FIRST_NAME")
    last_name = models.CharField(max_length=20, db_column="LAST_NAME")
    phone = models.CharField(max_length=15, unique=True, null=True, blank=True, db_column="PHONE")
    email = models.CharField(max_length=50, unique=True, null=True, blank=True, db_column="EMAIL")
    position = models.CharField(max_length=20, null=True, blank=True, db_column="POSITION")
    registration_date = models.DateField(db_column="REGISTRATION_DATE")

    class Meta:
        managed = False
        db_table = "MEMBER"

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
