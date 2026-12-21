
from rest_framework import serializers
from .models import Complaint
from accounts.models import UserProfile


class ComplaintSerializer(serializers.ModelSerializer):

    class Meta:
        model = Complaint
        fields = "__all__"
        read_only_fields = ["complaint_id"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        request = self.context.get("request")

        if request and request.user.is_authenticated:
            if request.user.groups.filter(name="Member").exists():
                profile = UserProfile.objects.filter(
                    user=request.user
                ).first()

                if profile and profile.member_id:
                    self.fields["member"].queryset = (
                        self.fields["member"].queryset.filter(
                            member_id=profile.member_id
                        )
                    )

                self.fields["member"].required = False

    def validate(self, attrs):
        request = self.context.get("request")

        if (
            request
            and request.user.is_authenticated
            and request.user.groups.filter(name="Member").exists()
        ):
            profile = UserProfile.objects.filter(
                user=request.user
            ).first()

            if not profile or not profile.member_id:
                raise serializers.ValidationError(
                    "Your account is not linked to a Member."
                )

            attrs["member_id"] = profile.member_id
            attrs["member"] = profile.member

        return attrs