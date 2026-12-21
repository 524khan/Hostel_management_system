
from rest_framework import serializers
from .models import Employee


class EmployeeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Employee
        fields = '__all__'

    def get_fields(self):
        fields = super().get_fields()

        request = self.context.get('request')

        if request and request.user.is_authenticated:
            is_admin = (
                request.user.is_superuser
                or request.user.groups.filter(name="Admin").exists()
            )

            if not is_admin:
                fields['employee_id'].read_only = True
                fields['salary'].read_only = True
                fields['work_contract'].read_only = True

        fields['employee_id'].read_only = True

        return fields
