from django.shortcuts import render
from django.views import View
from .models import Customer, Car, My_Order, OrderPlaced

# def home(request):
#  return render(request, 'app/home.html')

class CarView(View):
    def get(self, request):
        hatchback = Car.objects.filter(category='H')
        sedan = Car.objects.filter(category='S')
        suv = Car.objects.filter(category='SUV')
        muv = Car.objects.filter(category='MUV')
        return render(request, 'app/home.html',{'hatchback':hatchback, 'sedan':sedan, 'suv':suv, 'muv':muv})

# def product_detail(request):
#  return render(request, 'app/productdetail.html')

class CarDetailView(View):
    def get(self, request, pk):
        car = Car.objects.get(pk=pk)
        return render(request,'app/cardetail.html',{'car':car})

def add_to_cart(request):
 return render(request, 'app/addtocart.html')

def buy_now(request):
 return render(request, 'app/buynow.html')

def profile(request):
 return render(request, 'app/profile.html')

def address(request):
 return render(request, 'app/address.html')

def orders(request):
 return render(request, 'app/orders.html')

def change_password(request):
 return render(request, 'app/changepassword.html')

def suv(request, data=None):
 if data == None:
    cars = Car.objects
 
 return render(request, 'app/suv.html')

def login(request):
 return render(request, 'app/login.html')

def customerregistration(request):
 return render(request, 'app/customerregistration.html')

def checkout(request):
 return render(request, 'app/checkout.html')
