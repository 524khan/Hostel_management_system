
from django.db import models


class Employee(models.Model):
    employee_id = models.AutoField(primary_key=True, db_column="EMPLOYEE_ID")
    first_name = models.CharField(max_length=20, db_column="FIRST_NAME")
    last_name = models.CharField(max_length=20, db_column="LAST_NAME")
    phone = models.CharField(max_length=15, unique=True, null=True, blank=True, db_column="PHONE")
    email = models.CharField(max_length=50, unique=True, null=True, blank=True, db_column="EMAIL")
    position = models.CharField(max_length=20, null=True, blank=True, db_column="POSITION")
    work_contract = models.DateField(db_column="WORK_CONTRACT")
    salary = models.DecimalField(
        max_digits=10, decimal_places=2,
        null=True, blank=True, db_column="SALARY"
    )

    class Meta:
        managed = False
        db_table = "EMPLOYEES"

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
