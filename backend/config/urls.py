
from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path("admin/", admin.site.urls),

    # Hostel applications
    path("api/", include("members.urls")),
    path("api/", include("rooms.urls")),
    path("api/", include("employees.urls")),
    path("api/", include("guests.urls")),
    path("api/", include("payments.urls")),
    path("api/", include("allocations.urls")),
    path("api/", include("finance.urls")),
    path("api/", include("complaints.urls")),
    path("api/", include("food.urls")),

    # JWT authentication
    path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),

    # Account management
    path("api/accounts/", include("accounts.urls")),
    path("api-auth/", include("rest_framework.urls")),
]
