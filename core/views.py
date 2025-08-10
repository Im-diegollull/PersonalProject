from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import UserSerializer
from rest_framework.permissions import IsAuthenticated

from rest_framework import generics, permissions
from .models import Appointment
from .serializers import AppointmentSerializer

from .serializers import RegisterSerializer
from .models import User

from .models import PlanNutricional
from .serializers import PlanNutricionalSerializer
from rest_framework.parsers import MultiPartParser, FormParser

#temporal
from rest_framework import generics, permissions
from .serializers import UserSerializer
from django.contrib.auth import get_user_model
from core.permissions import IsAdminOrSuperadmin
from rest_framework.exceptions import PermissionDenied, ValidationError

# Create your views here.

#temporal users
User = get_user_model()

class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]


class MeView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class AppointmentListCreateView(generics.ListCreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user
        if user.rol == 'admin' or user.rol == 'superadmin':
            # Allow admin or superadmin to specify a patient ID
            paciente_id = self.request.data.get('paciente')
            if paciente_id:
                paciente = User.objects.get(id=paciente_id)
                serializer.save(paciente=paciente)
                return
        # If it's a patient or no ID was provided, save with the current user
        serializer.save(paciente=user)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = []


class PlanNutricionalListCreateView(generics.ListCreateAPIView):
    queryset = PlanNutricional.objects.all()
    serializer_class = PlanNutricionalSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):
        user = self.request.user
        if user.rol not in ['admin', 'superadmin']:
            raise PermissionDenied("Solo los administradores pueden subir planes.")
        
        paciente_id = self.request.data.get('paciente')
        if not paciente_id:
            raise ValidationError("Debe incluir el ID del paciente.")
        
        try:
            paciente = User.objects.get(id=paciente_id, rol='paciente')
        except User.DoesNotExist:
            raise ValidationError("Paciente no válido.")
        
        serializer.save(paciente=paciente)

    def get_queryset(self):
        user = self.request.user
        if user.rol in ['admin', 'superadmin']:
            return PlanNutricional.objects.all()
        elif user.rol == 'paciente':
            return PlanNutricional.objects.filter(paciente=user)
        return PlanNutricional.objects.none()



class PlanNutricionalDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = PlanNutricional.objects.all()
    serializer_class = PlanNutricionalSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrSuperadmin]

    def update(self, request, *args, **kwargs):
        user = request.user

        # Solo admin y superadmin pueden editar
        if user.rol not in ['admin', 'superadmin']:
            raise PermissionDenied("Solo los administradores pueden editar observaciones.")
        
        instance = self.get_object()
        partial = kwargs.pop('partial', False)

        # Solo se actualiza el campo 'observaciones'
        data = {'observaciones': request.data.get('observaciones', instance.observaciones)}

        serializer = self.get_serializer(instance, data=data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        return Response(serializer.data)
