from django.db import models
from django.conf import settings

from members.models import Member
from employees.models import Employee


class UserProfile(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        db_column="USER_ID",
        related_name="profile"
    )

    member = models.OneToOneField(
        Member,
        on_delete=models.PROTECT,
        db_column="MEMBER_ID",
        null=True,
        blank=True,
        related_name="user_profile"
    )

    employee = models.OneToOneField(
        Employee,
        on_delete=models.PROTECT,
        db_column="EMPLOYEE_ID",
        null=True,
        blank=True,
        related_name="user_profile"
    )

    class Meta:
        db_table = "USER_PROFILE"
        constraints = [
            models.CheckConstraint(
                condition=(
                    models.Q(member__isnull=True) |
                    models.Q(employee__isnull=True)
                ),
                name="profile_one_hostel_person"
            )
        ]

    def __str__(self):
        return self.user.username