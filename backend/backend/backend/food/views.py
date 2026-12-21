
from rest_framework import viewsets
from accounts.permissions import IsAdminOrManagerOrChef

from .models import Food, Menu, MenuItem
from .serializers import (
    FoodSerializer,
    MenuSerializer,
    MenuItemSerializer
)


class FoodViewSet(viewsets.ModelViewSet):
    queryset = Food.objects.all()
    serializer_class = FoodSerializer
    permission_classes = [IsAdminOrManagerOrChef]


class MenuViewSet(viewsets.ModelViewSet):
    queryset = Menu.objects.all()
    serializer_class = MenuSerializer
    permission_classes = [IsAdminOrManagerOrChef]


class MenuItemViewSet(viewsets.ModelViewSet):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer
    permission_classes = [IsAdminOrManagerOrChef]
