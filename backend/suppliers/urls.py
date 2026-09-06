from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    SupplierViewSet,
    ContractViewSet,
)

router = DefaultRouter()

router.register(
    r"suppliers",
    SupplierViewSet,
    basename="supplier",
)

router.register(
    r"contracts",
    ContractViewSet,
    basename="contract",
)

urlpatterns = [
    path(
        "",
        include(router.urls),
    ),
]