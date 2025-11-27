Pagina de sistema de Reservas Para Doctores/Quines/nutris

🔧 1. Planificación general del proyecto
Roles: paciente, admin, superadmin
Funcionalidades por rol:
Paciente: registro/login, ver y editar perfil, reservar hora, ver/descargar pauta.
Admin: ver agenda, subir pauta a paciente, aceptar o rechazar reservas.
Superadmin: gestionar todo (usuarios, admins, configuraciones del sistema).

🧠 2. Diseño de la base de datos (SQL)
Entidades básicas:

User: paciente o admin (Django puede manejar roles con su sistema de grupos o is_staff, is_superuser)
Appointment: fecha, hora, estado, relación con paciente y admin
Plan: archivo, fecha, paciente relacionado

⚙️ 3. Configuración inicial del backend con Django
Instalar Django
Configurar base de datos (SQLite al principio, luego PostgreSQL si quieres escalar)
Crear modelos
Crear endpoints (REST API) con Django REST Framework

🎨 4. Frontend con React
Login y registro
Calendario de reservas
Panel de paciente (ver pauta)
Panel de admin (ver pacientes y subir pautas)

📬 5. Notificaciones por correo (opcional)
Usar EmailMessage o send_mail de Django
Plantillas HTML para correos de confirmación

🛡️ 6. Autenticación y seguridad
Tokens JWT o sesiones
Control de acceso a rutas según el rol
Protección contra ataques comunes (CSRF, XSS, etc.)

📦 7. Despliegue
Usar Railway, Render, Vercel (frontend), etc.



Pasos de ejecucion:
1. entorno virtual (python3.13 -m venv env)
2. activar entorno virtual (source env/bin/activate)
3. instalar django (pip install django djangorestframework djangorestframework-simplejwt)
4. Crear proyecto django (django-admin startproject backend .)
5. Crear app (python manage.py startapp core)
6. Añadir la app al settings.py
7. Crear modelos (python manage.py makemigrations)
8. Crear superusuario (python manage.py createsuperuser)
9. Iniciar servidor (python manage.py runserver)

10. Configurar Django REST Framework en settings.py:
    ```python
    INSTALLED_APPS = [
        # ...
        'rest_framework',
        'rest_framework_simplejwt',
        'corsheaders',
        'core',
    ]

    # Configuración de REST Framework
    REST_FRAMEWORK = {
        'DEFAULT_AUTHENTICATION_CLASSES': (
            'rest_framework_simplejwt.authentication.JWTAuthentication',
        ),
        'DEFAULT_PERMISSION_CLASSES': [
            'rest_framework.permissions.IsAuthenticated',
        ]
    }

    # Configuración de CORS
    CORS_ALLOWED_ORIGINS = [
        'http://localhost:3000',  # URL de tu frontend
    ]
    ```

11. Configurar JWT en settings.py:
    ```python
    from datetime import timedelta

    SIMPLE_JWT = {
        'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
        'REFRESH_TOKEN_LIFETIME': timedelta(days=1),
    }
    ```

12. Crear serializers.py en la app core:
    ```python
    from rest_framework import serializers
    from django.contrib.auth import get_user_model

    User = get_user_model()

    class UserSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ('id', 'email', 'first_name', 'last_name', 'is_staff')
    ```

13. Crear views.py en la app core:
    ```python
    from rest_framework import generics, permissions
    from rest_framework.response import Response
    from rest_framework_simplejwt.views import TokenObtainPairView
    from .serializers import UserSerializer
    from django.contrib.auth import get_user_model

    User = get_user_model()

    class UserCreate(generics.CreateAPIView):
        queryset = User.objects.all()
        permission_classes = (permissions.AllowAny,)
        serializer_class = UserSerializer

    class UserProfile(generics.RetrieveUpdateAPIView):
        permission_classes = [permissions.IsAuthenticated]
        serializer_class = UserSerializer

        def get_object(self):
            return self.request.user
    ```

14. Configurar las URLs en core/urls.py:
    ```python
    from django.urls import path
    from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
    from . import views

    urlpatterns = [
        path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
        path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
        path('api/register/', views.UserCreate.as_view(), name='register'),
        path('api/me/', views.UserProfile.as_view(), name='profile'),
    ]
    ```

15. Configurar las URLs principales en backend/urls.py:
    ```python
    from django.contrib import admin
    from django.urls import path, include
    from django.conf import settings
    from django.conf.urls.static import static
    from rest_framework_schemas import get_schema_view

    urlpatterns = [
        path('admin/', admin.site.urls),
        path('api/', include('core.urls')),
        path('api/schema/', get_schema_view(title="API Schema", description="API for Nutricion App"), name='api-schema'),
    ]

    if settings.DEBUG:
        urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    ```

16. Configurar archivos estáticos y media en settings.py:
    ```python
    import os

    # Directorios de archivos estáticos y media
    STATIC_URL = '/static/'
    STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')
    
    MEDIA_URL = '/media/'
    MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
    ```

17. Instalar dependencias adicionales:
    ```bash
    pip install djangorestframework-simplejwt django-cors-headers python-dotenv
    ```

18. Crear archivo .env para variables de entorno:
    ```
    DEBUG=True
    SECRET_KEY=tu_clave_secreta_aqui
    DATABASE_URL=sqlite:///db.sqlite3
    ```

19. Configuración para producción (opcional):
    - Usar PostgreSQL en lugar de SQLite
    - Configurar WhiteNoise para archivos estáticos
    - Configurar Celery para tareas asíncronas
    - Configurar Redis para caché

20. Despliegue:
    - Configurar Gunicorn o uWSGI
    - Configurar Nginx como proxy inverso
    - Configurar SSL con Let's Encrypt
    - Configurar backups automáticos

## Comandos útiles

- Iniciar servidor de desarrollo: `python manage.py runserver`
- Crear migraciones: `python manage.py makemigrations`
- Aplicar migraciones: `python manage.py migrate`
- Crear superusuario: `python manage.py createsuperuser`
- Instalar dependencias: `pip install -r requirements.txt`
- Generar requirements: `pip freeze > requirements.txt`

## Estructura del proyecto

```
backend/
├── core/
│   ├── migrations/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── serializers.py
│   ├── urls.py
│   └── views.py
├── backend/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── manage.py
```
