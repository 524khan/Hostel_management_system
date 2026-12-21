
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
        choices=["Manager", "Chef", "Member"]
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

        # Check duplicate username
        if User.objects.filter(
            username=validated_data["username"]
        ).exists():
            raise serializers.ValidationError({
                "username": "Username already exists."
            })

        # Check Employee or Member
        if account_type in ["Manager", "Chef"]:

            person = Employee.objects.filter(
                employee_id=person_id
            ).first()

            if person is None:
                raise serializers.ValidationError({
                    "person_id": "Employee not found."
                })

            # Check employee position
            expected_position = account_type.lower()
            actual_position = (person.position or "").strip().lower()

            if actual_position != expected_position:
                raise serializers.ValidationError({
                    "account_type": (
                        f"This employee's position is "
                        f"{person.position}, not {account_type}."
                    )
                })

            # Prevent duplicate accounts
            if UserProfile.objects.filter(
                employee=person
            ).exists():
                raise serializers.ValidationError({
                    "person_id": "Employee already has an account."
                })

            profile_data = {"employee": person}

        else:

            person = Member.objects.filter(
                member_id=person_id
            ).first()

            if person is None:
                raise serializers.ValidationError({
                    "person_id": "Member not found."
                })

            if UserProfile.objects.filter(
                member=person
            ).exists():
                raise serializers.ValidationError({
                    "person_id": "Member already has an account."
                })

            profile_data = {"member": person}

        # Create Django user with hashed password
        user = User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"]
        )

        # Find the correct group
        group = Group.objects.filter(
            name=account_type
        ).first()

        if group is None:
            raise serializers.ValidationError({
                "account_type": "The selected role does not exist."
            })

        # Assign role
        user.groups.add(group)

        # Create profile
        return UserProfile.objects.create(
            user=user,
            **profile_data
        )

    def to_representation(self, instance):

        account_type = instance.user.groups.filter(
            name__in=["Manager", "Chef", "Member"]
        ).values_list("name", flat=True).first()

        if instance.employee_id is not None:
            person_id = instance.employee_id
        else:
            person_id = instance.member_id

        return {
            "message": "Account created successfully.",
            "username": instance.user.username,
            "account_type": account_type,
            "person_id": person_id
        }
