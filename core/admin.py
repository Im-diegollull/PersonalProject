from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Appointment, PlanNutricional

# Register your models here.
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
    ('Rol', {'fields': ('rol',)}),
)

    list_display = ('username', 'email', 'rol', 'is_staff', 'is_active')
    list_filter = ('rol',)

admin.site.register(User, UserAdmin)
admin.site.register(Appointment)
admin.site.register(PlanNutricional)

