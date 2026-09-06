from django.db import models


class Supplier(models.Model):

    supplier_name = models.CharField(
        max_length=150
    )

    country = models.CharField(
        max_length=100
    )

    category = models.CharField(
        max_length=100
    )

    contact_person = models.CharField(
        max_length=100
    )

    email = models.EmailField()

    phone = models.CharField(
        max_length=20
    )

    contract_value = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    delivery_score = models.IntegerField(
        default=100
    )

    risk_score = models.IntegerField(
        default=0
    )

    risk_level = models.CharField(
        max_length=20,
        default="Low"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def calculate_risk(self):

        score = 0

        # Contract Value Risk
        if self.contract_value > 100000:
            score += 30

        elif self.contract_value >= 50000:
            score += 15

        # Delivery Performance Risk
        if self.delivery_score < 60:
            score += 50

        elif self.delivery_score < 75:
            score += 30

        elif self.delivery_score < 90:
            score += 15

        # Country Risk
        high_risk_countries = [
            "Russia",
            "Iran",
            "North Korea"
        ]

        if self.country in high_risk_countries:
            score += 30

        self.risk_score = score

        if score >= 70:
            self.risk_level = "High"

        elif score >= 35:
            self.risk_level = "Medium"

        else:
            self.risk_level = "Low"

    def save(self, *args, **kwargs):

        self.calculate_risk()

        super().save(*args, **kwargs)

    def __str__(self):
        return self.supplier_name


class Contract(models.Model):

    STATUS_CHOICES = [
        ("Active", "Active"),
        ("Expiring Soon", "Expiring Soon"),
        ("Expired", "Expired"),
    ]

    supplier = models.ForeignKey(
        Supplier,
        on_delete=models.CASCADE,
        related_name="contracts"
    )

    contract_name = models.CharField(
        max_length=200
    )

    contract_value = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    start_date = models.DateField()

    end_date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Active"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.contract_name