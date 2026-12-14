
from rest_framework.generics import CreateAPIView

from .serializers import CreateAccountSerializer
from .permissions import IsAdminUser


class CreateAccountView(CreateAPIView):
    serializer_class = CreateAccountSerializer
    permission_classes = [IsAdminUser]
