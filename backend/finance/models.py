
from django.db import models


class Income(models.Model):
    income_id = models.AutoField(primary_key=True)
    income_type = models.CharField(max_length=20)
    description = models.CharField(max_length=20, null=True, blank=True)
    income_date = models.DateField()
    amount = models.CharField(max_length=20)

    class Meta:
        managed = False
        db_table = 'INCOME'


class Expense(models.Model):
    expense_id = models.AutoField(primary_key=True)
    expense_type = models.CharField(max_length=20)
    description = models.CharField(max_length=20, null=True, blank=True)
    expense_date = models.DateField()
    amount = models.CharField(max_length=20)

    class Meta:
        managed = False
        db_table = 'EXPENSE'
