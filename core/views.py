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
from datetime import datetime, time, timedelta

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

    def get_queryset(self):
        user = self.request.user
        all_param = self.request.query_params.get('all')
        # Admin ve sus consultas; paciente ve sus reservas; superadmin ve todo
        if user.rol == 'admin':
            # Permitir que admin vea todas con ?all=1
            if all_param in ['1', 'true', 'True']:
                return Appointment.objects.all()
            return Appointment.objects.filter(admin=user)
        if user.rol == 'paciente':
            return Appointment.objects.filter(paciente=user)
        return Appointment.objects.all()

    def perform_create(self, serializer):
        user = self.request.user
        if user.rol == 'admin' or user.rol == 'superadmin':
            # Allow admin or superadmin to specify a patient ID
            paciente_id = self.request.data.get('paciente')
            if paciente_id:
                paciente = User.objects.get(id=paciente_id)
                # El admin creador queda asignado como admin de la cita
                serializer.save(paciente=paciente, admin=user)
                return
        # If it's a patient or no ID was provided, save with the current user
        # Asignar admin por defecto (primer usuario con rol 'admin')
        default_admin = User.objects.filter(rol='admin').first()
        if not default_admin:
            raise ValidationError("No hay administradores disponibles para asignar a la cita.")
        serializer.save(paciente=user, admin=default_admin)


class AppointmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Admin/superadmin: pueden ver sus consultas o todas si es superadmin
        if user.rol == 'admin':
            return Appointment.objects.filter(admin=user)
        if user.rol == 'paciente':
            return Appointment.objects.filter(paciente=user)
        return Appointment.objects.all()

    def perform_update(self, serializer):
        user = self.request.user
        # Solo admin o superadmin pueden cambiar el estado
        if user.rol not in ['admin', 'superadmin']:
            raise PermissionDenied("No tiene permisos para actualizar esta cita.")
        serializer.save()


class AvailableSlotsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        date_str = request.query_params.get('date')  # formato esperado YYYY-MM-DD
        if not date_str:
            raise ValidationError("Parámetro 'date' es requerido (YYYY-MM-DD)")

        try:
            target_date = datetime.strptime(date_str, '%Y-%m-%d').date()
        except ValueError:
            raise ValidationError("Formato de fecha inválido. Use YYYY-MM-DD")

        # En este ejemplo, asumimos un solo admin (o el primero disponible). Si no hay admin, igualmente devolvemos slots genéricos.
        admin_user = User.objects.filter(rol='admin').first()

        start_hour = 9
        end_hour = 18
        slot_minutes = 30

        slots = []
        current_dt = datetime.combine(target_date, time(hour=start_hour, minute=0))
        end_dt = datetime.combine(target_date, time(hour=end_hour, minute=0))

        # Obtiene las citas del admin para ese día (no canceladas), si existe un admin
        day_start = datetime.combine(target_date, time.min)
        day_end = datetime.combine(target_date, time.max)
        if admin_user:
            booked = Appointment.objects.filter(admin=admin_user, fecha_hora__range=(day_start, day_end)).exclude(estado='cancelada')
            booked_times = set(a.fecha_hora.replace(second=0, microsecond=0) for a in booked)
        else:
            booked_times = set()

        while current_dt < end_dt:
            is_available = current_dt not in booked_times
            slots.append({
                'id': current_dt.strftime('%H:%M'),
                'time': current_dt.strftime('%H:%M'),
                'available': is_available,
            })
            current_dt += timedelta(minutes=slot_minutes)

        return Response(slots)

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
