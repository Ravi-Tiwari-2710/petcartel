from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    pass

class Product(models.Model):
    CATEGORY_CHOICES = [
        ('food', 'Food & Treats'),
        ('toys', 'Toys'),
        ('accessories', 'Accessories'),
        ('healthcare', 'Healthcare'),
    ]

    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='food')
    image_url = models.CharField(max_length=500, blank=True, null=True) # For emoji or actual image path
    emoji = models.CharField(max_length=10, blank=True, null=True) # For displaying emojis as placeholders
    is_bestseller = models.BooleanField(default=False)
    is_new = models.BooleanField(default=False)
    is_popular = models.BooleanField(default=False)
    is_premium = models.BooleanField(default=False)
    is_essential = models.BooleanField(default=False)

    def __str__(self):
        return self.name