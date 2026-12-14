
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from django.db import transaction
from rest_framework import serializers

from members.models import Member
from employees.models import Employee
from .models import UserProfile

User = get_user_model()


class CreateAccountSerializer(serializers.Serializer):
    account_type = serializers.ChoiceField(
        choices=["Employee", "Member"]
    )
    person_id = serializers.IntegerField()
    username = serializers.CharField(max_length=150)
    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    @transaction.atomic
    def create(self, validated_data):
        account_type = validated_data["account_type"]
        person_id = validated_data["person_id"]

        if User.objects.filter(
            username=validated_data["username"]
        ).exists():
            raise serializers.ValidationError(
                {"username": "Username already exists."}
            )

        if account_type == "Employee":
            person = Employee.objects.filter(
                employee_id=person_id
            ).first()
            if person is None:
                raise serializers.ValidationError(
                    {"person_id": "Employee not found."}
                )
            if UserProfile.objects.filter(employee=person).exists():
                raise serializers.ValidationError(
                    {"person_id": "Employee already has an account."}
                )
            profile_data = {"employee": person}

        else:
            person = Member.objects.filter(
                member_id=person_id
            ).first()
            if person is None:
                raise serializers.ValidationError(
                    {"person_id": "Member not found."}
                )
            if UserProfile.objects.filter(member=person).exists():
                raise serializers.ValidationError(
                    {"person_id": "Member already has an account."}
                )
            profile_data = {"member": person}

        user = User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"]
        )

        group = Group.objects.get(name=account_type)
        user.groups.add(group)

        return UserProfile.objects.create(
            user=user,
            **profile_data
        )

    def to_representation(self, instance):
        if instance.employee_id is not None:
            account_type = "Employee"
            person_id = instance.employee_id
        else:
            account_type = "Member"
            person_id = instance.member_id

        return {
            "message": "Account created successfully.",
            "username": instance.user.username,
            "account_type": account_type,
            "person_id": person_id
        }
