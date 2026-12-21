
from rest_framework.routers import DefaultRouter

from .views import (
    FoodViewSet,
    MenuViewSet,
    MenuItemViewSet
)

router = DefaultRouter()

router.register('food', FoodViewSet, basename='food')
router.register('menus', MenuViewSet, basename='menu')
router.register('menu-items', MenuItemViewSet, basename='menu-item')

urlpatterns = router.urls
