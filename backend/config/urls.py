
from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    
)

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),

    # Members
    path('api/', include('members.urls')),

    # Rooms
    path('api/', include('rooms.urls')),

    # Employees
    path('api/', include('employees.urls')),

    # Guests
    path('api/', include('guests.urls')),

    # Payments
    path('api/', include('payments.urls')),

    # Allocations
    path('api/', include('allocations.urls')),

    # Finance
    path('api/', include('finance.urls')),

    # Complaints
    path('api/', include('complaints.urls')),

    # Food
    path('api/', include('food.urls')),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),

path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
