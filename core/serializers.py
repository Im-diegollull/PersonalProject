from pickletools import read_bytes1
from rest_framework import serializers
from .models import User, Appointment, PlanNutricional
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'rol']


class AppointmentSerializer(serializers.ModelSerializer):
    paciente = serializers.StringRelatedField(read_only=True)
    admin = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Appointment
        fields = ['id', 'paciente', 'admin', 'fecha_hora', 'estado', 'notas']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2', 'rol']
        extra_kwargs = {
            'rol':{'default':'paciente'}
        }
        
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({'password': 'Las contraseñas no coinciden'})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password2')
        password = validated_data.pop('password')
        user = User.objects.create(**validated_data, password=password)
        return user

class PlanNutricionalSerializer(serializers.ModelSerializer):
    paciente = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = PlanNutricional

        fields = '__all__'
        read_only_fields = ['archivo', 'fecha_subida', 'paciente']
        
        
        