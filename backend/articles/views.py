from rest_framework import generics
from django.db import models

from .models import Article, Category
from .serializers import ArticleSerializer, CategorySerializer


class ArticleListAPIView(generics.ListAPIView):
    serializer_class = ArticleSerializer

    def get_queryset(self):
        queryset = Article.objects.filter(
            is_published=True
        ).select_related(
            "author",
            "category"
        ).order_by(
            "-published_date"
        )

        # Search
        search = self.request.query_params.get("search")

        if search:
            queryset = queryset.filter(
                models.Q(title__icontains=search)
                | models.Q(excerpt__icontains=search)
                | models.Q(body__icontains=search)
            )

        # Category filter
        category = self.request.query_params.get("category")

        if category and category != "all":
            queryset = queryset.filter(
                category__slug=category
            )

        return queryset


class ArticleDetailAPIView(generics.RetrieveAPIView):
    serializer_class = ArticleSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Article.objects.filter(
            is_published=True
        ).select_related(
            "author",
            "category"
        )


class CategoryListAPIView(generics.ListAPIView):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer