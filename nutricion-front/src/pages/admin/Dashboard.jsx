import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Users, FileText, Calendar, LogOut, Home, Phone, Clock } from 'lucide-react';
import Navbar from '../../components/Navbar';

const AdminDashboard = () => {
  const { logout, currentUser } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      {/* Navbar global */}
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-pink-500">Panel Admin</h2>
          <p className="text-gray-600 text-sm mt-1">
            Bienvenido/a, {currentUser?.username}
          </p>
        </div>
        <nav className="mt-6">
          {/* Links de navegación principal */}
          <div className="px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Navegación Principal
          </div>
          <Link
            to="/"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Home className="h-5 w-5 mr-3" />
            Inicio
          </Link>
          <Link
            to="/servicios"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <FileText className="h-5 w-5 mr-3" />
            Servicios
          </Link>
          <Link
            to="/contacto"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Phone className="h-5 w-5 mr-3" />
            Contacto
          </Link>
          
          {/* Separador */}
          <div className="my-2 border-t border-gray-200"></div>
          
          {/* Links de administración */}
          <div className="px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Administración
          </div>
          <Link
            to="/admin/usuarios"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Users className="h-5 w-5 mr-3" />
            Usuarios
          </Link>
          <Link
            to="/admin/pautas"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <FileText className="h-5 w-5 mr-3" />
            Pautas Nutricionales
          </Link>
          <Link
            to="/admin/calendario"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Calendar className="h-5 w-5 mr-3" />
            Calendario
          </Link>
          
          {/* Separador */}
          <div className="my-2 border-t border-gray-200"></div>
          
          <button
            onClick={handleLogout}
            className="flex items-center w-full text-left px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Cerrar Sesión
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow">
          <div className="w-full mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900">
              Panel de Administración
            </h1>
          </div>
        </header>
        <main className="w-full mx-auto py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
