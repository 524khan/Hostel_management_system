from django.http import HttpRequest
def home(request):
    return HttpRequest("wleco to django")