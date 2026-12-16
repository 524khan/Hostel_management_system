from rest_framework import viewsets

from .models import Income, Expense
from .serializers import IncomeSerializer, ExpenseSerializer
from accounts.permissions import IsAdminOrManager

class IncomeViewSet(viewsets.ModelViewSet):
    queryset = Income.objects.all()
    serializer_class = IncomeSerializer
    permission_classes = [IsAdminOrManager]

class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    permission_classes = [IsAdminOrManager]