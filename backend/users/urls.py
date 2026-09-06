from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    RegisterView,
    LoginView,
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

    path(
        'register/',
        RegisterView.as_view(),
        name='register'
    ),

    path(
        'login/',
        LoginView.as_view(),
        name='login'
    ),

]