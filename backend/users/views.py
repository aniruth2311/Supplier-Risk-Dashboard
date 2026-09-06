from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import viewsets

from .models import User, AuditLog

from .serializers import (
    UserSerializer,
    AuditLogSerializer
)


class RegisterView(APIView):

    def post(self, request):

        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():

            user = serializer.save()

            AuditLog.objects.create(
                user_id=user.id,
                action=f"Registered User: {user.name}"
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginView(APIView):

    def post(self, request):

        email = request.data.get("email")
        password = request.data.get("password")

        try:

            user = User.objects.get(
                email=email,
                password=password
            )

            AuditLog.objects.create(
                user_id=user.id,
                action="User Logged In"
            )

            refresh = RefreshToken()

            refresh["user_id"] = user.id

            return Response({

                "message": "Login Successful",

                "refresh": str(refresh),

                "access": str(refresh.access_token),

                "user": {
                    "id": user.id,
                    "name": user.name,
                    "email": user.email,
                    "role": user.role
                }

            })

        except User.DoesNotExist:

            return Response(
                {"error": "Invalid Credentials"},
                status=401
            )


class UserManagementViewSet(viewsets.ModelViewSet):

    queryset = User.objects.all()

    serializer_class = UserSerializer

    def perform_create(self, serializer):

        user = serializer.save()

        AuditLog.objects.create(
            user_id=user.id,
            action=f"Created User: {user.name}"
        )

    def perform_update(self, serializer):

        user = serializer.save()

        AuditLog.objects.create(
            user_id=user.id,
            action=f"Updated User: {user.name}"
        )

    def perform_destroy(self, instance):

        AuditLog.objects.create(
            user_id=instance.id,
            action=f"Deleted User: {instance.name}"
        )

        instance.delete()


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):

    queryset = AuditLog.objects.all().order_by(
        "-created_at"
    )

    serializer_class = AuditLogSerializer