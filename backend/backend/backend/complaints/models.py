
from django.db import models
from members.models import Member


class Complaint(models.Model):
    complaint_id = models.AutoField(primary_key=True, db_column="COMPLAINT_ID")
    status = models.CharField(max_length=20, db_column="STATUS")
    description = models.CharField(max_length=100, null=True, blank=True, db_column="DESCRIPTION")
    complaint_date = models.DateField(db_column="COMPLAINT_DATE")

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="MEMBER_ID",
        related_name="complaints"
    )

    class Meta:
        managed = False
        db_table = "COMPLAINT"

    def __str__(self):
        return f"Complaint {self.complaint_id}"
