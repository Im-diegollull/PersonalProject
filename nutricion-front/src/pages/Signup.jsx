import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password2: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          rol: "paciente"
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error de registro:', errorData);
        
        // Extraer mensajes de error de diferentes formatos posibles
        let errorMessage = '';
        if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (typeof errorData === 'object') {
          // Recorrer todas las propiedades del objeto de error
          Object.keys(errorData).forEach(key => {
            const value = errorData[key];
            if (Array.isArray(value)) {
              errorMessage += `${key}: ${value.join(', ')}\n`;
            } else {
              errorMessage += `${key}: ${value}\n`;
            }
          });
        } else {
          errorMessage = 'Error al registrar usuario';
        }
        
        throw new Error(errorMessage);
      }

      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-pink-500 mb-6 text-center">Crea tu cuenta</h2>

        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <input
          type="text"
          name="username"
          placeholder="RUT o nombre de usuario"
          value={formData.username}
          onChange={handleChange}
          className="w-full border border-pink-300 rounded-md px-4 py-2 mb-4"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-pink-300 rounded-md px-4 py-2 mb-4"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          className="w-full border border-pink-300 rounded-md px-4 py-2 mb-4"
          required
        />
        <input
          type="password"
          name="password2"
          placeholder="Confirmar contraseña"
          value={formData.password2}
          onChange={handleChange}
          className="w-full border border-pink-300 rounded-md px-4 py-2 mb-6"
          required
        />

        <button
          type="submit"
          className="w-full bg-pink-400 hover:bg-pink-500 text-white font-semibold py-2 rounded-md transition"
        >
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Signup;
