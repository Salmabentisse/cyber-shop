from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, CategoryViewSet

# Crée le routeur automatique
router = DefaultRouter()
router.register('products', ProductViewSet)    # /api/products/
router.register('categories', CategoryViewSet)  # /api/categories/

urlpatterns = [
    path('api/', include(router.urls)),          # /api/... redirige vers ProductViewSet et CategoryViewSet
]
