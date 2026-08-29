from django.contrib import admin
from .models import Article, Category


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "author",
        "category",
        "published_date",
        "is_published",
    )

    list_filter = (
        "is_published",
        "category",
        "published_date",
    )

    search_fields = (
        "title",
        "excerpt",
        "body",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }