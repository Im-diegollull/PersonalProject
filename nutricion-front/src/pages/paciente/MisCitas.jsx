import React, { useState, useEffect } from 'react';
import { appointmentService } from '../../services/api';
import { Calendar, Clock, CheckCircle, AlertCircle, Plus, ChevronDown, ChevronUp } from 'lucide-react';

const MisCitas = () => {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAgendarForm, setShowAgendarForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [agendarLoading, setAgendarLoading] = useState(false);
  const [agendarSuccess, setAgendarSuccess] = useState(false);
  const [agendarError, setAgendarError] = useState(null);

  useEffect(() => {
    const fetchCitas = async () => {
      try {
        const data = await appointmentService.getAppointments();
        setCitas(data);
        setLoading(false);
      } catch (err) {
        console.error('Error al cargar citas:', err);
        setError('No se pudieron cargar tus citas. Por favor, intenta más tarde.');
        setLoading(false);
      }
    };

    fetchCitas();
  }, [agendarSuccess]);
  
  // Generar fechas para el calendario (próximos 30 días)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Solo incluir días laborables (lunes a viernes)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date);
      }
    }
    
    return dates;
  };

  const availableDates = generateDates();

  // Simular horarios disponibles para la fecha seleccionada
  useEffect(() => {
    if (!showAgendarForm) return;
    
    const fetchAvailableSlots = async () => {
      setAgendarLoading(true);
      try {
        // En un caso real, esto vendría del backend
        // Aquí simulamos horarios disponibles
        const slots = [];
        const startHour = 9; // 9 AM
        const endHour = 18; // 6 PM
        
        for (let hour = startHour; hour < endHour; hour++) {
          // Añadir slot cada hora
          slots.push({
            id: `${hour}:00`,
            time: `${hour}:00`,
            available: Math.random() > 0.3 // 70% de probabilidad de estar disponible
          });
          
          // Añadir slot cada media hora
          if (hour < endHour - 1) {
            slots.push({
              id: `${hour}:30`,
              time: `${hour}:30`,
              available: Math.random() > 0.3
            });
          }
        }
        
        setAvailableSlots(slots);
      } catch (err) {
        console.error('Error al cargar horarios disponibles:', err);
        setAgendarError('No se pudieron cargar los horarios disponibles. Por favor, intenta más tarde.');
      } finally {
        setAgendarLoading(false);
      }
    };

    fetchAvailableSlots();
  }, [selectedDate, showAgendarForm]);

  const formatFecha = (fechaString) => {
    const fecha = new Date(fechaString);
    return fecha.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatCalendarDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };
  
  const isDateSelected = (date) => {
    return date.toDateString() === selectedDate.toDateString();
  };
  
  const handleDateClick = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleSlotClick = (slot) => {
    if (slot.available) {
      setSelectedSlot(slot);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedSlot) {
      setAgendarError('Por favor, selecciona un horario disponible.');
      return;
    }
    
    setAgendarLoading(true);
    setAgendarError(null);
    
    try {
      // Formato de fecha para el backend: YYYY-MM-DD HH:MM
      const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')} ${selectedSlot.time}`;
      
      // En un caso real, enviaríamos la cita al backend
      // await appointmentService.createAppointment({ fecha_hora: formattedDate });
      
      // Simulamos éxito
      setAgendarSuccess(true);
      setSelectedSlot(null);
      setShowAgendarForm(false);
      
      // Resetear el mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setAgendarSuccess(false);
      }, 5000);
    } catch (err) {
      console.error('Error al agendar cita:', err);
      setAgendarError('No se pudo agendar la cita. Por favor, intenta más tarde.');
    } finally {
      setAgendarLoading(false);
    }
  };
  
  const toggleAgendarForm = () => {
    setShowAgendarForm(!showAgendarForm);
    if (!showAgendarForm) {
      setSelectedDate(new Date());
      setSelectedSlot(null);
      setAgendarError(null);
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'confirmada':
        return 'text-green-600';
      case 'pendiente':
        return 'text-yellow-600';
      case 'cancelada':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getEstadoIcon = (estado) => {
    switch (estado) {
      case 'confirmada':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pendiente':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'cancelada':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  if (loading && !showAgendarForm) {
    return <div className="text-center py-10">Cargando tus citas...</div>;
  }

  if (error && !showAgendarForm) {
    return <div className="text-center text-red-500 py-10">{error}</div>;
  }

  if (citas.length === 0 && !showAgendarForm) {
    return (
      <div>
        <div className="text-center py-10">
          <div className="mb-4">
            <Calendar className="h-12 w-12 text-pink-400 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900">No tienes citas programadas</h3>
          <p className="mt-2 text-gray-600">
            Puedes agendar una nueva cita haciendo clic en el botón de abajo.
          </p>
          <button
            onClick={toggleAgendarForm}
            className="mt-4 flex items-center mx-auto px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600"
          >
            <Plus className="h-5 w-5 mr-2" />
            Agendar Nueva Cita
          </button>
        </div>
        
        {showAgendarForm && renderAgendarForm()}
      </div>
    );
  }

  const renderAgendarForm = () => {
    return (
      <div className="bg-white shadow rounded-lg overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Agendar Nueva Cita</h2>
        </div>
        
        <div className="p-6">
          {agendarSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-md mb-6 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>¡Cita agendada con éxito! Pronto recibirás una confirmación.</span>
            </div>
          )}
          
          {agendarError && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md mb-6 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span>{agendarError}</span>
            </div>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calendario */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Selecciona una fecha</h3>
              <div className="grid grid-cols-7 gap-1 mb-4">
                <div className="text-center text-sm font-medium text-gray-500">Lun</div>
                <div className="text-center text-sm font-medium text-gray-500">Mar</div>
                <div className="text-center text-sm font-medium text-gray-500">Mié</div>
                <div className="text-center text-sm font-medium text-gray-500">Jue</div>
                <div className="text-center text-sm font-medium text-gray-500">Vie</div>
                <div className="text-center text-sm font-medium text-gray-500">Sáb</div>
                <div className="text-center text-sm font-medium text-gray-500">Dom</div>
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {/* Espacios vacíos para alinear el calendario */}
                {Array.from({ length: new Date(availableDates[0].getFullYear(), availableDates[0].getMonth(), 1).getDay() }, (_, i) => (
                  <div key={`empty-${i}`} className="h-12"></div>
                ))}
                
                {/* Días del mes */}
                {availableDates.map((date, index) => (
                  <button
                    key={index}
                    onClick={() => handleDateClick(date)}
                    className={`h-12 rounded-md flex items-center justify-center ${
                      isDateSelected(date)
                        ? 'bg-pink-500 text-white'
                        : 'hover:bg-pink-100'
                    } ${
                      date.getDay() === 0 || date.getDay() === 6
                        ? 'text-gray-400 cursor-not-allowed'
                        : ''
                    }`}
                    disabled={date.getDay() === 0 || date.getDay() === 6}
                  >
                    <span>{date.getDate()}</span>
                  </button>
                ))}
              </div>
              
              <div className="mt-4 text-center text-sm text-gray-500">
                <Calendar className="h-4 w-4 inline mr-1" />
                Fecha seleccionada: {formatCalendarDate(selectedDate)}
              </div>
            </div>
            
            {/* Horarios disponibles */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Selecciona un horario</h3>
              
              {agendarLoading ? (
                <div className="text-center py-8">Cargando horarios disponibles...</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => handleSlotClick(slot)}
                      className={`p-3 rounded-md flex items-center justify-center ${
                        selectedSlot && selectedSlot.id === slot.id
                          ? 'bg-pink-500 text-white'
                          : slot.available
                          ? 'bg-white border border-gray-200 hover:bg-pink-100'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                      disabled={!slot.available}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{slot.time}</span>
                    </button>
                  ))}
                </div>
              )}
              
              {selectedSlot && (
                <div className="mt-6">
                  <button
                    onClick={handleSubmit}
                    disabled={agendarLoading}
                    className="w-full py-3 px-4 bg-pink-500 hover:bg-pink-600 text-white rounded-md font-medium flex items-center justify-center"
                  >
                    {agendarLoading ? (
                      <span>Agendando...</span>
                    ) : (
                      <>
                        <Calendar className="h-5 w-5 mr-2" />
                        <span>Confirmar Cita</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {agendarSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-md mb-6 flex items-center">
          <CheckCircle className="h-5 w-5 mr-2" />
          <span>¡Cita agendada con éxito! Pronto recibirás una confirmación.</span>
        </div>
      )}
      
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Mis Citas</h2>
          <button
            onClick={toggleAgendarForm}
            className="flex items-center text-pink-500 hover:text-pink-600"
          >
            {showAgendarForm ? (
              <>
                <ChevronUp className="h-5 w-5 mr-1" />
                <span>Ocultar formulario</span>
              </>
            ) : (
              <>
                <Plus className="h-5 w-5 mr-1" />
                <span>Agendar nueva</span>
              </>
            )}
          </button>
        </div>
        
        {showAgendarForm && renderAgendarForm()}
        
        {citas.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {citas.map((cita) => (
              <li key={cita.id} className="p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Calendar className="h-6 w-6 text-pink-500" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">{formatFecha(cita.fecha_hora)}</h3>
                      <div className={`flex items-center ${getEstadoColor(cita.estado)}`}>
                        {getEstadoIcon(cita.estado)}
                        <span className="ml-1 capitalize">{cita.estado}</span>
                      </div>
                    </div>
                    <p className="mt-1 text-gray-600">
                      <span className="font-medium">Nutricionista:</span> {cita.admin}
                    </p>
                    {cita.notas && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-md">
                        <p className="text-sm text-gray-700">{cita.notas}</p>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-10">
            <div className="mb-4">
              <Calendar className="h-12 w-12 text-pink-400 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No tienes citas programadas</h3>
            <p className="mt-2 text-gray-600">
              Puedes agendar una nueva cita usando el botón de arriba.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MisCitas;
