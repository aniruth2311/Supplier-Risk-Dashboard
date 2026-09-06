from django.contrib import admin
from django.urls import path, include

urlpatterns = [

    path(
        'admin/',
        admin.site.urls
    ),

    path(
        'api/',
        include('suppliers.urls')
    ),

    path(
        'api/',
        include('dashboard.urls')
    ),

    path(
        'api/',
        include('users.management_urls')
    ),

    path(
        'api/auth/',
        include('authentication.urls')
    ),
]