from django.urls import path
from .views import MeView, AppointmentListCreateView
from .views import AppointmentDetailView
from .views import AvailableSlotsView
from .views import RegisterView
from .views import PlanNutricionalListCreateView
from .views import PlanNutricionalDetailView
#temporal
from .views import UserListView

urlpatterns = [
    path('me/', MeView.as_view(), name='me'),# perfil del usuario
    path('appointments/', AppointmentListCreateView.as_view(), name='appointment'),# lista de citas
    path('appointments/<int:pk>/', AppointmentDetailView.as_view(), name='appointment-detail'),
    path('available-slots/', AvailableSlotsView.as_view(), name='available-slots'),
    path('register/', RegisterView.as_view(), name='register'),# registro de usuarios
    path('plans/', PlanNutricionalListCreateView.as_view(), name='plans-list-create'),# lista de planes
    path('users/', UserListView.as_view(), name='users'),#temporal
    path('plans/<int:pk>/', PlanNutricionalDetailView.as_view(), name='plan-detail'),
]