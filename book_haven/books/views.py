
from django.shortcuts import render, get_object_or_404
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Book
from .serializers import BookSerializer


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    permission_classes = [AllowAny]


def home(request):

    books = Book.objects.all()

    categories = Book.objects.values_list(
        'genre',
        flat=True
    ).distinct()

    context = {
        'books': books,
        'categories': categories,
    }

    return render(request, 'books/home.html', context)
