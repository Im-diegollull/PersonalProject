import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const CalendarioAdmin = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Obtener citas desde la API
  const fetchCitas = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/appointments/?all=1', {
        headers: {
          'Authorization': token ? `Bearer ${token}` : undefined,
        },
      });
      const data = await response.json();
      
      const formattedEvents = data.map((cita) => {
        const start = new Date(cita.fecha_hora);
        const end = new Date(start.getTime() + 60 * 60 * 1000); // duracion 1h
        const estado = (cita.estado || '').toLowerCase();
        return {
          id: cita.id,
          title: `${cita.paciente} - ${estado}`,
          // Usar objetos Date en local para evitar desplazamientos por zona horaria
          start,
          end,
          backgroundColor: getEventColor(estado),
          borderColor: getEventColor(estado),
          extendedProps: {
            ...cita,
            estado,
          },
        };
      });
      
      setEvents(formattedEvents);
    } catch (error) {
      console.error('Error al cargar las citas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getEventColor = (estado) => {
    const e = (estado || '').toLowerCase();
    switch (e) {
      case 'pendiente':
        return '#F59E0B'; // Amarillo
      case 'confirmada':
        return '#10B981'; // Verde
      case 'cancelada':
        return '#EF4444'; // Rojo
      default:
        return '#6B7280'; // Gris
    }
  };

  const handleEventClick = (clickInfo) => {
    setSelectedEvent(clickInfo.event);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = async (nuevoEstado) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8000/api/appointments/${selectedEvent.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : undefined,
        },
        body: JSON.stringify({ estado: nuevoEstado })
      });
      if (!res.ok) {
        if (res.status === 403) {
          alert('No tienes permiso para modificar esta cita (no eres el admin asignado).');
        } else if (res.status === 401) {
          alert('Sesión expirada. Vuelve a iniciar sesión.');
        } else {
          alert('No se pudo actualizar la cita.');
        }
        return;
      }
      
      // Actualizar el estado local
      setEvents((prev) => prev.map((event) =>
        event.id === selectedEvent.id
          ? {
              ...event,
              title: `${event.extendedProps.paciente} - ${nuevoEstado}`,
              backgroundColor: getEventColor(nuevoEstado),
              borderColor: getEventColor(nuevoEstado),
              extendedProps: {
                ...event.extendedProps,
                estado: nuevoEstado,
              },
            }
          : event
      ));
      // Volver a cargar desde el backend para mantener sincronizado
      await fetchCitas();
      
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error al actualizar el estado de la cita:', error);
    }
  };

  useEffect(() => {
    fetchCitas();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Calendario de Citas</h1>
        <div className="flex flex-wrap gap-2 mt-4 items-center">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-400 rounded-full mr-2"></div>
            <span className="text-sm">Pendiente</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm">Confirmada</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
            <span className="text-sm">Rechazada</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm">Completada</span>
          </div>
          <button
            onClick={fetchCitas}
            className="ml-auto px-3 py-1.5 bg-pink-500 text-white text-sm rounded hover:bg-pink-600"
          >
            Refrescar
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          locale={esLocale}
          timeZone="local"
          events={events}
          eventClick={handleEventClick}
          allDaySlot={false}
          slotMinTime="08:00:00"
          slotMaxTime="21:00:00"
          height="auto"
          // Mostrar fines de semana para que las citas en sábado se vean en semana/día
          weekends={true}
          businessHours={{
            daysOfWeek: [1, 2, 3, 4, 5],
            startTime: '09:00',
            endTime: '20:00',
          }}
        />
      </div>

      {/* Modal de Detalle de Cita */}
      <Transition appear show={isModalOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setIsModalOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  {selectedEvent && (
                    <>
                      <Dialog.Title
                        as="h3"
                        className="text-lg font-medium leading-6 text-gray-900"
                      >
                        Detalles de la Cita
                      </Dialog.Title>
                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="text-sm text-gray-500">Paciente</p>
                          <p className="font-medium">
                            {selectedEvent.extendedProps.paciente}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Fecha y Hora</p>
                          <p className="font-medium">
                            {new Date(selectedEvent.start).toLocaleDateString('es-ES', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                            {' a las '}
                            {new Date(selectedEvent.start).toLocaleTimeString('es-ES', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Estado</p>
                          <div className="flex items-center mt-1">
                            <div 
                              className="w-3 h-3 rounded-full mr-2"
                              style={{
                                backgroundColor: getEventColor(selectedEvent.extendedProps.estado)
                              }}
                            ></div>
                            <span className="capitalize">
                              {selectedEvent.extendedProps.estado}
                            </span>
                          </div>
                        </div>
                        {selectedEvent.extendedProps.notas && (
                          <div>
                            <p className="text-sm text-gray-500">Notas</p>
                            <p className="mt-1 text-gray-700">
                              {selectedEvent.extendedProps.notas}
                            </p>
                          </div>
                        )}
                      </div>

                      {selectedEvent.extendedProps.estado === 'pendiente' ? (
                        <div className="mt-6 flex justify-between">
                          <button
                            type="button"
                            className="inline-flex justify-center rounded-md border border-transparent bg-red-100 px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                            onClick={() => handleUpdateStatus('cancelada')}
                          >
                            <XCircleIcon className="h-5 w-5 mr-1" />
                            Cancelar
                          </button>
                          <div className="flex space-x-3">
                            <button
                              type="button"
                              className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
                              onClick={() => setIsModalOpen(false)}
                            >
                              Cerrar
                            </button>
                            <button
                              type="button"
                              className="inline-flex justify-center rounded-md border border-transparent bg-green-100 px-4 py-2 text-sm font-medium text-green-900 hover:bg-green-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
                              onClick={() => handleUpdateStatus('confirmada')}
                            >
                              <CheckCircleIcon className="h-5 w-5 mr-1" />
                              Confirmar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-6 flex justify-end">
                          <button
                            type="button"
                            className="inline-flex justify-center rounded-md border border-transparent bg-pink-100 px-4 py-2 text-sm font-medium text-pink-900 hover:bg-pink-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
                            onClick={() => setIsModalOpen(false)}
                          >
                            Cerrar
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};

export default CalendarioAdmin;
