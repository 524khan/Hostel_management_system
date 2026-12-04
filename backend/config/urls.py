
from django.contrib import admin
from django.urls import path, include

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
]
