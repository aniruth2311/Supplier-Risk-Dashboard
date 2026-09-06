from django.db import models


class User(models.Model):

    ROLE_CHOICES = (
        ('ADMIN', 'ADMIN'),
        ('USER', 'USER'),
    )

    name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    password = models.CharField(max_length=255)

    role = models.CharField(
        max_length=10,
        choices=ROLE_CHOICES
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.name


class AuditLog(models.Model):

    user_id = models.IntegerField()

    action = models.CharField(
        max_length=255
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.action