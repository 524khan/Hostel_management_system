from django.core.exceptions import ValidationError
from django.db import models
from django.conf import settings
from members.models import Member
from employees.models import Employee


class UserProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        db_column="USER_ID"
    )

    member = models.OneToOneField(
        Member,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        db_column="MEMBER_ID"
    )

    employee = models.OneToOneField(
        Employee,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        db_column="EMPLOYEE_ID"
    )

    class Meta:
        db_table = "USER_PROFILE"
def clean(self):
    super().clean()

    if bool(self.member_id) == bool(self.employee_id):
        raise ValidationError(
            "A profile must link to exactly one Member or Employee."
        )
    def __str__(self):
        return self.user.username
