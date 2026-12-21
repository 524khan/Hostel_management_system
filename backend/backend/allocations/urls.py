from rest_framework.routers import DefaultRouter
from .views import RoomAllocationViewSet

router = DefaultRouter()

router.register(
    'allocations',
    RoomAllocationViewSet,
    basename='allocation'
)

urlpatterns = router.urls