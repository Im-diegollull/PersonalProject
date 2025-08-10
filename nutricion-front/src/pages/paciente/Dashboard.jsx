import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FileText, Calendar, LogOut, User, Home, Phone, Clock } from 'lucide-react';
import Navbar from '../../components/Navbar';

const PacienteDashboard = () => {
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
          <h2 className="text-2xl font-bold text-pink-500">Mi Nutrición</h2>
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
            to="/agendar"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Clock className="h-5 w-5 mr-3" />
            Agendar Hora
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
          
          {/* Links de área personal */}
          <div className="px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Mi Área Personal
          </div>
          <Link
            to="/paciente/perfil"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <User className="h-5 w-5 mr-3" />
            Mi Perfil
          </Link>
          <Link
            to="/paciente/pautas"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <FileText className="h-5 w-5 mr-3" />
            Mis Pautas Nutricionales
          </Link>
          <Link
            to="/paciente/citas"
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-pink-100 hover:text-pink-500"
          >
            <Calendar className="h-5 w-5 mr-3" />
            Mis Citas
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
              Mi Panel Nutricional
            </h1>
          </div>
        </header>
        <main className="w-full mx-auto py-6 sm:px-6 lg:px-8">
          {/* Si no hay Outlet, mostrar contenido por defecto */}
          <Outlet />
        </main>
      </div>
      </div>
    </div>
  );
};

export default PacienteDashboard;
