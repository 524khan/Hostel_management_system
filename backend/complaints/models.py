
from django.db import models
from members.models import Member


class Complaint(models.Model):
    complaint_id = models.AutoField(primary_key=True)
    status = models.CharField(max_length=20)
    description = models.CharField(max_length=100)
    complaint_date = models.DateField()

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        db_column='MEMBER_ID'
    )

    class Meta:
        managed = False
        db_table = 'COMPLAINT'
