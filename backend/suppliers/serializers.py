from rest_framework import serializers
from .models import Supplier, Contract


class SupplierSerializer(serializers.ModelSerializer):

    class Meta:
        model = Supplier
        fields = "__all__"


class ContractSerializer(serializers.ModelSerializer):

    supplier_name = serializers.CharField(
        source="supplier.supplier_name",
        read_only=True
    )

    class Meta:
        model = Contract
        fields = "__all__"