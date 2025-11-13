from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login
from .forms import CustomUserCreationForm
from .models import Product
from django.db.models import Q
from django.http import JsonResponse
from django.core.paginator import Paginator

def index(request):
    popular_products = Product.objects.filter(is_popular=True)[:3] # Get 3 popular products
    return render(request, 'index.html', {'popular_products': popular_products})

def shop(request):
    products = Product.objects.all()
    query = request.GET.get('q')
    category = request.GET.get('category')
    sort_by = request.GET.get('sort_by', '-is_popular') # Default sort by popular

    if query:
        products = products.filter(Q(name__icontains=query) | Q(description__icontains=query))

    if category and category != 'all':
        products = products.filter(category=category)

    # Apply sorting
    products = products.order_by(sort_by)

    # Implement pagination
    paginator = Paginator(products, 9) # Show 9 products per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    context = {
        'page_obj': page_obj,
        'products': page_obj.object_list, # Pass the products for the current page
        'categories': Product.CATEGORY_CHOICES,
        'selected_category': category,
        'query': query,
        'sort_by': sort_by,
    }
    return render(request, 'shop.html', context)

def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk)
    return render(request, 'product_detail.html', {'product': product})

def product_suggestions(request):
    query = request.GET.get('q', '')
    if query:
        suggestions = Product.objects.filter(name__icontains=query).values_list('name', flat=True)[:5]
    else:
        suggestions = []
    return JsonResponse(list(suggestions), safe=False)

def services(request):
    return render(request, 'services.html')

def about(request):
    return render(request, 'about.html')

def contact(request):
    return render(request, 'contact.html')

def cart(request):
    return render(request, 'cart.html')

def signup(request):
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('index')
    else:
        form = CustomUserCreationForm()
    return render(request, 'registration/signup.html', {'form': form})