from rest_framework.views import APIView
from rest_framework.response import Response

from suppliers.models import Supplier, Contract
from users.models import User, AuditLog


class DashboardStatsView(APIView):

    def get(self, request):

        suppliers = Supplier.objects.all()

        high_risk = suppliers.filter(
            risk_level="High"
        ).count()

        medium_risk = suppliers.filter(
            risk_level="Medium"
        ).count()

        low_risk = suppliers.filter(
            risk_level="Low"
        ).count()

        total_contract_value = sum(
            supplier.contract_value
            for supplier in suppliers
        )

        average_delivery_score = (
            sum(
                supplier.delivery_score
                for supplier in suppliers
            ) / suppliers.count()
            if suppliers.count() > 0
            else 0
        )

        country_counts = {}

        for supplier in suppliers:

            country = supplier.country

            if country in country_counts:
                country_counts[country] += 1
            else:
                country_counts[country] = 1

        country_distribution = []

        for country, count in country_counts.items():

            country_distribution.append({
                "country": country,
                "count": count,
            })

        return Response({

            # Dashboard Cards
            "total_suppliers": suppliers.count(),

            "total_users": User.objects.count(),

            "active_contracts": Contract.objects.count(),

            # Analytics
            "high_risk": high_risk,

            "medium_risk": medium_risk,

            "low_risk": low_risk,

            "total_contract_value": total_contract_value,

            "average_delivery_score": round(
                average_delivery_score,
                2
            ),

            "country_distribution": country_distribution,

            # Recent Suppliers
            "recent_suppliers": list(
                Supplier.objects.order_by("-id")
                .values(
                    "supplier_name",
                    "country",
                    "risk_level"
                )[:5]
            ),

            # Recent Users
            "recent_users": list(
                User.objects.order_by("-id")
                .values(
                    "name",
                    "email",
                    "role"
                )[:5]
            ),

            # Recent Audit Logs
            "recent_logs": list(
                AuditLog.objects.order_by("-id")
                .values(
                    "action",
                    "created_at"
                )[:5]
            ),

            # High Risk Supplier List
            "high_risk_suppliers": list(
                Supplier.objects.filter(
                    risk_level="High"
                )
                .values(
                    "supplier_name",
                    "country",
                    "risk_level"
                )[:5]
            ),

        })