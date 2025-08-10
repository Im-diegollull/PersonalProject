import React, { useState, useEffect } from 'react';
import { planService, userService } from '../../services/api';
import { FileText, Upload, Loader, Check, X } from 'lucide-react';

const PlanesNutricionales = () => {
  const [planes, setPlanes] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    paciente: '',
    observaciones: '',
    archivo: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [planesData, pacientesData] = await Promise.all([
          planService.getPlans(),
          userService.getAllUsers(),
        ]);
        
        // Filtrar solo pacientes
        const solosPacientes = pacientesData.filter(user => user.rol === 'paciente');
        
        setPlanes(planesData);
        setPacientes(solosPacientes);
      } catch (err) {
        console.error('Error al cargar datos:', err);
        setError('No se pudieron cargar los datos. Por favor, intenta de nuevo más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      archivo: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.paciente || !formData.archivo) {
      setError('Por favor, selecciona un paciente y un archivo.');
      return;
    }
    
    try {
      setUploading(true);
      setError(null);
      
      // Crear FormData para enviar el archivo
      const data = new FormData();
      data.append('archivo', formData.archivo);
      data.append('paciente', formData.paciente);
      if (formData.observaciones) {
        data.append('observaciones', formData.observaciones);
      }
      
      await planService.uploadPlan(data);
      
      // Actualizar la lista de planes
      const planesData = await planService.getPlans();
      setPlanes(planesData);
      
      // Resetear el formulario
      setFormData({
        paciente: '',
        observaciones: '',
        archivo: null,
      });
      
      // Mostrar mensaje de éxito
      setSuccess('Plan nutricional subido correctamente.');
      
      // Limpiar el mensaje de éxito después de 3 segundos
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
      
    } catch (err) {
      console.error('Error al subir plan:', err);
      setError('No se pudo subir el plan. Por favor, intenta de nuevo.');
    } finally {
      setUploading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="h-8 w-8 text-pink-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Formulario para subir plan */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Subir nuevo plan nutricional
          </h3>
          
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <span className="block sm:inline">{error}</span>
              <button 
                className="absolute top-0 bottom-0 right-0 px-4 py-3"
                onClick={() => setError(null)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
          
          {success && (
            <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
              <div className="flex items-center">
                <Check className="h-5 w-5 mr-2" />
                <span className="block sm:inline">{success}</span>
              </div>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="paciente" className="block text-sm font-medium text-gray-700">
                Paciente
              </label>
              <select
                id="paciente"
                name="paciente"
                value={formData.paciente}
                onChange={handleChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm rounded-md"
              >
                <option value="">Selecciona un paciente</option>
                {pacientes.map((paciente) => (
                  <option key={paciente.id} value={paciente.id}>
                    {paciente.username} ({paciente.email})
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="observaciones" className="block text-sm font-medium text-gray-700">
                Observaciones
              </label>
              <textarea
                id="observaciones"
                name="observaciones"
                rows={3}
                value={formData.observaciones}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="Añade observaciones sobre el plan nutricional..."
              />
            </div>
            
            <div>
              <label htmlFor="archivo" className="block text-sm font-medium text-gray-700">
                Archivo del plan (PDF)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="archivo"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-pink-600 hover:text-pink-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-pink-500"
                    >
                      <span>Sube un archivo</span>
                      <input
                        id="archivo"
                        name="archivo"
                        type="file"
                        className="sr-only"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                      />
                    </label>
                    <p className="pl-1">o arrastra y suelta</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX hasta 10MB</p>
                </div>
              </div>
              {formData.archivo && (
                <p className="mt-2 text-sm text-gray-500">
                  Archivo seleccionado: {formData.archivo.name}
                </p>
              )}
            </div>
            
            <div>
              <button
                type="submit"
                disabled={uploading}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              >
                {uploading ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Subiendo...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    Subir Plan
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Lista de planes */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Planes Nutricionales
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Lista de todos los planes nutricionales subidos
          </p>
        </div>
        
        {planes.length === 0 ? (
          <div className="px-4 py-5 sm:px-6 text-center text-gray-500">
            No hay planes nutricionales disponibles
          </div>
        ) : (
          <div className="border-t border-gray-200">
            <ul className="divide-y divide-gray-200">
              {planes.map((plan) => (
                <li key={plan.id} className="px-4 py-4 sm:px-6 hover:bg-pink-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-pink-200 rounded-full flex items-center justify-center">
                        <FileText className="h-6 w-6 text-pink-500" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          Plan de {plan.paciente}
                        </div>
                        <div className="text-sm text-gray-500">
                          Subido el {formatDate(plan.fecha_subida)}
                        </div>
                        {plan.observaciones && (
                          <div className="text-sm text-gray-500 mt-1">
                            <span className="font-medium">Observaciones:</span> {plan.observaciones}
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <a
                        href={plan.archivo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-pink-700 bg-pink-100 hover:bg-pink-200"
                      >
                        Ver archivo
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanesNutricionales;
