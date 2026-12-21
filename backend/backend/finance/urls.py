from rest_framework.routers import DefaultRouter
from .views import IncomeViewSet, ExpenseViewSet

router = DefaultRouter()

router.register('income', IncomeViewSet, basename='income')
router.register('expenses', ExpenseViewSet, basename='expense')

urlpatterns = router.urls