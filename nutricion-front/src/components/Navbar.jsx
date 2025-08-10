import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, LogOut } from "lucide-react";

const Navbar = () => {
  const { currentUser, isAdmin, logout } = useAuth();
  
  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };
  
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo / Nombre que redirige a Home */}
        <Link to="/" className="text-2xl font-bold text-pink-400 hover:text-pink-500 transition">
          NutriLlull
        </Link>

        {/* Enlaces de navegación */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-pink-500 transition">Inicio</Link>
          <Link to="/servicios" className="hover:text-pink-500 transition">Servicios</Link>
          <Link to="/agendar" className="hover:text-pink-500 transition">Agendar</Link>
          <Link to="/contacto" className="hover:text-pink-500 transition">Contacto</Link>
        </div>

        {/* Botón de login o perfil según estado de autenticación */}
        <div className="hidden md:flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-4">
              <Link to={isAdmin ? "/admin" : "/paciente"}>
                <button className="flex items-center bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-xl transition">
                  <User className="h-4 w-4 mr-2" />
                  Mi Perfil
                </button>
              </Link>
              <button 
                onClick={handleLogout}
                className="flex items-center text-gray-600 hover:text-pink-500 transition"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Salir
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-xl transition">
                Iniciar Sesión
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
