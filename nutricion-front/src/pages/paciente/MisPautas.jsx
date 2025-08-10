import React, { useState, useEffect } from 'react';
import { planService } from '../../services/api';
import { FileText, Download, Calendar } from 'lucide-react';

const MisPautas = () => {
  const [pautas, setPautas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPautas = async () => {
      try {
        const data = await planService.getPlans();
        setPautas(data);
        setLoading(false);
      } catch (err) {
        console.error('Error al cargar pautas:', err);
        setError('No se pudieron cargar tus pautas nutricionales. Por favor, intenta más tarde.');
        setLoading(false);
      }
    };

    fetchPautas();
  }, []);

  const formatFecha = (fechaString) => {
    const fecha = new Date(fechaString);
    return fecha.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="text-center py-10">Cargando tus pautas nutricionales...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 py-10">{error}</div>;
  }

  if (pautas.length === 0) {
    return (
      <div className="text-center py-10">
        <div className="mb-4">
          <FileText className="h-12 w-12 text-pink-400 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No tienes pautas nutricionales asignadas</h3>
        <p className="mt-2 text-gray-600">
          Tu nutricionista te asignará pautas después de tu primera consulta.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Mis Pautas Nutricionales</h2>
      </div>
      <ul className="divide-y divide-gray-200">
        {pautas.map((pauta) => (
          <li key={pauta.id} className="p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <FileText className="h-6 w-6 text-pink-500" />
              </div>
              <div className="ml-4 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Pauta Nutricional</h3>
                  <span className="text-sm text-gray-500">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    {formatFecha(pauta.fecha_subida)}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center">
                  <a 
                    href={pauta.archivo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-pink-100 text-pink-700 rounded-md hover:bg-pink-200"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Descargar Pauta
                  </a>
                </div>
                
                {pauta.observaciones && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Observaciones:</h4>
                    <div className="p-3 bg-gray-50 rounded-md">
                      <p className="text-sm text-gray-700">{pauta.observaciones}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MisPautas;
