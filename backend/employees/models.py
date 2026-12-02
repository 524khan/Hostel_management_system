from django.db import models


class Employee(models.Model):

    employee_id = models.AutoField(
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

    email = models.CharField(
        max_length=30,
        null=True,
        blank=True
    )

    position = models.CharField(
        max_length=20,
        null=True,
        blank=True
    )

    work_contract = models.DateField()

    salary = models.CharField(max_length=10)

    class Meta:
        managed = False
        db_table = 'EMPLOYEES'

    def __str__(self):
        return f"{self.first_name} {self.last_name}"