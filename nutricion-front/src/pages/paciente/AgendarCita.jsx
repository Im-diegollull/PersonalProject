import React, { useState, useEffect } from 'react';
import { appointmentService } from '../../services/api';
import { Calendar as CalendarIcon, Clock, Check, AlertCircle } from 'lucide-react';

const AgendarCita = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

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
    const fetchAvailableSlots = async () => {
      setLoading(true);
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
        setError('No se pudieron cargar los horarios disponibles. Por favor, intenta más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchAvailableSlots();
  }, [selectedDate]);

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
      setError('Por favor, selecciona un horario disponible.');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Formato de fecha para el backend: YYYY-MM-DD HH:MM
      const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')} ${selectedSlot.time}`;
      
      // En un caso real, enviaríamos la cita al backend
      // await appointmentService.createAppointment({ fecha_hora: formattedDate });
      
      // Simulamos éxito
      setSuccess(true);
      setSelectedSlot(null);
      
      // Resetear el mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (err) {
      console.error('Error al agendar cita:', err);
      setError('No se pudo agendar la cita. Por favor, intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const isDateSelected = (date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Agendar Nueva Cita</h2>
      </div>
      
      <div className="p-6">
        {success ? (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-md mb-6 flex items-center">
            <Check className="h-5 w-5 mr-2" />
            <span>¡Cita agendada con éxito! Pronto recibirás una confirmación.</span>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md mb-6 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span>{error}</span>
          </div>
        ) : null}
        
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
              <CalendarIcon className="h-4 w-4 inline mr-1" />
              Fecha seleccionada: {formatDate(selectedDate)}
            </div>
          </div>
          
          {/* Horarios disponibles */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Selecciona un horario</h3>
            
            {loading ? (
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
                  disabled={loading}
                  className="w-full py-3 px-4 bg-pink-500 hover:bg-pink-600 text-white rounded-md font-medium flex items-center justify-center"
                >
                  {loading ? (
                    <span>Agendando...</span>
                  ) : (
                    <>
                      <CalendarIcon className="h-5 w-5 mr-2" />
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

export default AgendarCita;
