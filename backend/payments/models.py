
from django.db import models
from members.models import Member


class Payment(models.Model):
    payment_id = models.AutoField(primary_key=True, db_column="PAYMENT_ID")
    payment_type = models.CharField(max_length=20, db_column="PAYMENT_TYPE")
    amount = models.DecimalField(max_digits=10, decimal_places=2, db_column="AMOUNT")
    payment_method = models.CharField(max_length=20, null=True, blank=True, db_column="PAYMENT_METHOD")
    payment_date = models.DateField(db_column="PAYMENT_DATE")

    member = models.ForeignKey(
        Member,
        on_delete=models.DO_NOTHING,
        null=True,
        blank=True,
        db_column="MEMBER_ID",
        related_name="payments"
    )

    class Meta:
        managed = False
        db_table = "PAYMENT"

    def __str__(self):
        return f"Payment {self.payment_id}"
