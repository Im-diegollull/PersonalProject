// Servicio para manejar las peticiones a la API
const API_URL = 'http://127.0.0.1:8000/api';

// Función para manejar errores de fetch
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Ocurrió un error en la petición');
  }
  return response.json();
};

// Servicio de autenticación
export const authService = {
  // Login de usuario
  login: async (credentials) => {
    const response = await fetch(`${API_URL}/token/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  // Registro de usuario
  register: async (userData) => {
    const response = await fetch(`${API_URL}/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  // Obtener información del usuario actual
  getCurrentUser: async () => {
    const token = localStorage.getItem('token');
    if (!token) return null;

    const response = await fetch(`${API_URL}/me/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

// Servicio de usuarios (para administradores)
export const userService = {
  // Obtener todos los usuarios
  getAllUsers: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/users/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

// Servicio de citas
export const appointmentService = {
  // Obtener todas las citas
  getAppointments: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/appointments/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Crear una nueva cita
  createAppointment: async (appointmentData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/appointments/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(appointmentData),
    });
    return handleResponse(response);
  },

  // Obtener slots disponibles por fecha (YYYY-MM-DD)
  getAvailableSlots: async (dateStr) => {
    const token = localStorage.getItem('token');
    const url = `${API_URL}/available-slots/?date=${encodeURIComponent(dateStr)}`;
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

// Servicio de planes nutricionales
export const planService = {
  // Obtener todos los planes (para admin) o planes del usuario (para paciente)
  getPlans: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/plans/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Obtener un plan específico
  getPlan: async (planId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/plans/${planId}/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Subir un nuevo plan (solo para admin)
  uploadPlan: async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/plans/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData, // FormData para subir archivos
    });
    return handleResponse(response);
  },

  // Actualizar observaciones de un plan (solo para admin)
  updatePlanObservations: async (planId, observations) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/plans/${planId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ observaciones: observations }),
    });
    return handleResponse(response);
  },
};
