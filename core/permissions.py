from rest_framework import permissions

class IsAdminOrSuperadmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and (request.user.rol == 'admin' or request.user.rol == 'superadmin')
    