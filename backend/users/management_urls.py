from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    UserManagementViewSet,
    AuditLogViewSet
)

router = DefaultRouter()

router.register(
    r'users',
    UserManagementViewSet
)

router.register(
    r'audit-logs',
    AuditLogViewSet
)

urlpatterns = [
    path(
        '',
        include(router.urls)
    ),
]