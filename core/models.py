

# Create your models here.
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.conf import settings

class User(AbstractUser):
    ROLES = (
        ('paciente', 'Paciente'),
        ('admin', 'Admin'),
        ('superadmin', 'Superadmin'),
    )
    rol = models.CharField(max_length=20, choices=ROLES, default='paciente')

    def __str__(self):
        return f'{self.username} ({self.rol})'

class Appointment(models.Model):
    ESTADO_CHOICES = (
        ('pendiente', 'Pendiente'),
        ('confirmada', 'Confirmada'),
        ('cancelada', 'Cancelada'),
    )
    paciente  = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reservas')
    admin = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='consultas')
    fecha_hora = models.DateTimeField()
    estado = models.CharField(max_length=20, choices=ESTADO_CHOICES, default='pendiente')
    notas = models.TextField(blank=True, null=True)

    def __str__(self):
        return f'{self.paciente.username} - {self.fecha_hora.strftime('%Y-%m-%d %H:%M')}  {self.estado}'

class PlanNutricional(models.Model):
    paciente = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='planes')
    archivo = models.FileField(upload_to='planes/')
    fecha_subida = models.DateTimeField(auto_now_add=True)
    observaciones = models.TextField(blank=True, null=True)

    def __str__(self):
        return f'Plan de {self.paciente.username} - {self.fecha_subida.strftime('%Y-%m-%d %H:%M')}'
        