from django.core.management.base import BaseCommand
from store.models import Product

class Command(BaseCommand):
    help = 'Populates the database with initial product data.'

    def handle(self, *args, **options):
        products_data = [
            {
                'name': 'Royal Canin Adult Dog Food',
                'description': 'Premium nutrition with balanced proteins and vitamins for adult dogs',
                'price': 3499.00,
                'category': 'food',
                'emoji': '🥩',
                'is_bestseller': True,
            },
            {
                'name': 'Whiskas Adult Cat Food',
                'description': 'Complete nutrition with real fish and essential vitamins for cats',
                'price': 1899.00,
                'category': 'food',
                'emoji': '🐟',
                'is_new': True,
            },
            {
                'name': 'Pedigree DentaStix',
                'description': 'Daily dental care treats that reduce tartar buildup by up to 80%',
                'price': 599.00,
                'category': 'food',
                'emoji': '🦴',
            },
            {
                'name': 'Interactive Ball Launcher',
                'description': 'Automatic ball launcher for hours of fetch fun and exercise',
                'price': 2499.00,
                'category': 'toys',
                'emoji': '🎾',
            },
            {
                'name': 'Cat Tunnel & Feather Set',
                'description': 'Complete play set with tunnel, feather wands, and interactive toys',
                'price': 899.00,
                'category': 'toys',
                'emoji': '🧶',
                'is_popular': True,
            },
            {
                'name': 'Premium Leather Collar',
                'description': 'Soft padded leather collar with adjustable buckle and name tag',
                'price': 799.00,
                'category': 'accessories',
                'emoji': '📿',
            },
            {
                'name': 'Orthopedic Pet Bed',
                'description': 'Memory foam bed for joint support and comfortable sleep',
                'price': 3999.00,
                'category': 'accessories',
                'emoji': '🛏️',
                'is_premium': True,
            },
            {
                'name': 'Multivitamin Supplements',
                'description': 'Complete multivitamin formula for healthy skin, coat, and immunity',
                'price': 1299.00,
                'category': 'healthcare',
                'emoji': '💊',
            },
            {
                'name': 'Organic Pet Shampoo',
                'description': 'Natural formula with aloe vera and oatmeal for sensitive skin',
                'price': 649.00,
                'category': 'healthcare',
                'emoji': '🧴',
            },
            {
                'name': 'Dental Care Kit',
                'description': 'Complete kit with toothbrush, toothpaste, and finger brush',
                'price': 499.00,
                'category': 'healthcare',
                'emoji': '🦷',
                'is_essential': True,
            },
            {
                'name': 'Pet Travel Carrier',
                'description': 'Airline-approved carrier with mesh windows and shoulder strap',
                'price': 2799.00,
                'category': 'accessories',
                'emoji': '🎒',
            },
            {
                'name': 'Interactive Puzzle Toy',
                'description': 'Mental stimulation toy with treat-dispensing compartments',
                'price': 1499.00,
                'category': 'toys',
                'emoji': '🎮',
            },
        ]

        for product_data in products_data:
            Product.objects.get_or_create(name=product_data['name'], defaults=product_data)
            self.stdout.write(self.style.SUCCESS(f'Successfully added/updated product: {product_data['name']}'))

        self.stdout.write(self.style.SUCCESS('Product database populated successfully!'))
