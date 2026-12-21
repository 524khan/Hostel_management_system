
from django.db import models


class Income(models.Model):
    income_id = models.AutoField(primary_key=True, db_column="INCOME_ID")
    income_type = models.CharField(max_length=20, db_column="INCOME_TYPE")
    description = models.CharField(max_length=100, null=True, blank=True, db_column="DESCRIPTION")
    income_date = models.DateField(db_column="INCOME_DATE")
    amount = models.DecimalField(max_digits=10, decimal_places=2, db_column="AMOUNT")

    class Meta:
        managed = False
        db_table = "INCOME"

    def __str__(self):
        return f"Income {self.income_id}"


class Expense(models.Model):
    expense_id = models.AutoField(primary_key=True, db_column="EXPENSE_ID")
    expense_type = models.CharField(max_length=20, db_column="EXPENSE_TYPE")
    description = models.CharField(max_length=100, null=True, blank=True, db_column="DESCRIPTION")
    expense_date = models.DateField(db_column="EXPENSE_DATE")
    amount = models.DecimalField(max_digits=10, decimal_places=2, db_column="AMOUNT")

    class Meta:
        managed = False
        db_table = "EXPENSE"

    def __str__(self):
        return f"Expense {self.expense_id}"
