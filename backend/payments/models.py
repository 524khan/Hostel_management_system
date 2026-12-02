from django.db import models
from members.models import Member


class Payment(models.Model):

    payment_id = models.AutoField(
        primary_key=True
    )

    payment_type = models.CharField(
        max_length=20
    )

    amount = models.CharField(
        max_length=20
    )

    payment_method = models.CharField(
        max_length=10,
        null=True,
        blank=True
    )

    payment_date = models.DateField()

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        db_column='MEMBER_ID',
        null=True,
        blank=True
    )

    class Meta:
        managed = False
        db_table = 'PAYMENT'

    def __str__(self):
        return str(self.payment_id)