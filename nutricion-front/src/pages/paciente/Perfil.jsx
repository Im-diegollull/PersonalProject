import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const Perfil = () => {
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      setUserData(currentUser);
      setLoading(false);
    }
  }, [currentUser]);

  if (loading) {
    return <div className="text-center py-10">Cargando información de perfil...</div>;
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Mi Perfil</h2>
      
      <div className="space-y-4">
        <div className="flex items-center">
          <div className="w-40 h-40 bg-pink-200 rounded-full flex items-center justify-center text-4xl text-pink-500 font-bold">
            {userData?.username?.charAt(0).toUpperCase()}
          </div>
          
          <div className="ml-6">
            <h3 className="text-lg font-medium">{userData?.username}</h3>
            <p className="text-gray-600">{userData?.email}</p>
            <p className="text-pink-500 mt-2 capitalize">{userData?.rol}</p>
          </div>
        </div>
        
        <div className="mt-8 border-t pt-4">
          <h4 className="font-medium text-gray-700 mb-2">Información Personal</h4>
          <p className="text-gray-600">
            <span className="font-medium">Usuario:</span> {userData?.username}
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Correo:</span> {userData?.email}
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Rol:</span> {userData?.rol}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
