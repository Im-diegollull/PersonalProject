🔧 1. Planificación general del proyecto
Roles: paciente, admin (tu hermana), superadmin
Funcionalidades por rol:
Paciente: registro/login, ver y editar perfil, reservar hora, ver/descargar pauta.
Admin (nutricionista): ver agenda, subir pauta a paciente, aceptar o rechazar reservas.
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

10. Crear endpoints, registrar el modelo user en el panel de admin(core/admin.py)


