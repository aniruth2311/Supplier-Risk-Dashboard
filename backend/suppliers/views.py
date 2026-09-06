from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.decorators import api_view

from .models import Supplier, Contract
from .serializers import SupplierSerializer, ContractSerializer
from .permissions import IsAdminUserRole

from users.models import AuditLog


class SupplierViewSet(viewsets.ModelViewSet):

    queryset = Supplier.objects.all()

    serializer_class = SupplierSerializer

    def get_permissions(self):

        if self.action in ["list", "retrieve"]:
            return [AllowAny()]

        return [IsAdminUserRole()]

    # CREATE LOG
    def perform_create(self, serializer):

        supplier = serializer.save()

        AuditLog.objects.create(
            user_id=1,
            action=f"Created Supplier: {supplier.supplier_name}"
        )

    # UPDATE LOG
    def perform_update(self, serializer):

        supplier = serializer.save()

        AuditLog.objects.create(
            user_id=1,
            action=f"Updated Supplier: {supplier.supplier_name}"
        )

    # DELETE LOG
    def perform_destroy(self, instance):

        AuditLog.objects.create(
            user_id=1,
            action=f"Deleted Supplier: {instance.supplier_name}"
        )

        instance.delete()


class ContractViewSet(viewsets.ModelViewSet):

    queryset = Contract.objects.all().order_by("-id")

    serializer_class = ContractSerializer

    def get_permissions(self):

        if self.action in ["list", "retrieve"]:
            return [AllowAny()]

        return [IsAdminUserRole()]


@api_view(["GET"])
def dashboard_stats(request):

    total_suppliers = Supplier.objects.count()

    from users.models import User

    total_users = User.objects.count()

    active_contracts = Contract.objects.filter(
        status="Active"
    ).count()

    return Response({
        "total_suppliers": total_suppliers,
        "total_users": total_users,
        "active_contracts": active_contracts
    })