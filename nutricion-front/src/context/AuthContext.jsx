import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/api';

// Crear el contexto de autenticación
const AuthContext = createContext();

// Hook personalizado para usar el contexto de autenticación
export const useAuth = () => {
  return useContext(AuthContext);
};

// Proveedor del contexto de autenticación
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Verificar si hay un usuario autenticado al cargar la aplicación
  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const user = await authService.getCurrentUser();
          setCurrentUser(user);
        }
      } catch (err) {
        console.error('Error al cargar el usuario:', err);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  // Función para iniciar sesión
  const login = async (credentials) => {
    try {
      setError(null);
      const data = await authService.login(credentials);
      localStorage.setItem('token', data.access);
      if (data.refresh) {
        localStorage.setItem('refreshToken', data.refresh);
      }
      const user = await authService.getCurrentUser();
      setCurrentUser(user);
      return user;
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
      throw err;
    }
  };

  // Función para registrar un nuevo usuario
  const register = async (userData) => {
    try {
      setError(null);
      await authService.register(userData);
      // Después de registrar, iniciamos sesión automáticamente
      return await login({
        username: userData.username,
        password: userData.password,
      });
    } catch (err) {
      setError(err.message || 'Error al registrar usuario');
      throw err;
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setCurrentUser(null);
  };

  // Valores que se proporcionarán a través del contexto
  const value = {
    currentUser,
    loading,
    error,
    login,
    register,
    logout,
    isAdmin: currentUser?.rol === 'admin' || currentUser?.rol === 'superadmin',
    isPaciente: currentUser?.rol === 'paciente',
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
