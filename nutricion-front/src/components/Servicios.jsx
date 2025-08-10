import React from "react";
import { Heart, Dumbbell, Leaf, ClipboardCheck } from "lucide-react";

// Datos de los servicios
const servicios = [
  {
    icon: <Heart className="w-8 h-8 text-pink-500" />,
    titulo: "Nutrición Clínica",
    descripcion: "Planes personalizados para mejorar tu salud y tratar patologías como diabetes, hipertensión o colesterol elevado.",
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-pink-500" />,
    titulo: "Nutrición Deportiva",
    descripcion: "Asesoría para mejorar tu rendimiento físico, ganar masa muscular o prepararte para una competencia.",
  },
  {
    icon: <Leaf className="w-8 h-8 text-pink-500" />,
    titulo: "Estilo de Vida Vegano o Vegetariano",
    descripcion: "Adaptaciones saludables y balanceadas para tus preferencias alimentarias.",
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-pink-500" />,
    titulo: "Educación Nutricional",
    descripcion: "Aprende a comer bien, sin culpas ni dietas extremas. Te enseño cómo cuidar tu cuerpo con conciencia.",
  },
];

const Servicios = () => {
  return (
    <section id="servicios" className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-pink-600 mb-10">
          ¿Cómo puedo ayudarte?
        </h2>

        {/* Tarjetas de servicios */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((servicio, index) => (
            <div
              key={index}
              className="bg-pink-50 rounded-2xl p-6 shadow hover:shadow-md transition"
            >
              <div className="mb-4 flex justify-center">{servicio.icon}</div>
              <h3 className="text-xl font-semibold text-pink-600 mb-2">{servicio.titulo}</h3>
              <p className="text-gray-600 text-sm">{servicio.descripcion}</p>
            </div>
          ))}
        </div>

        {/* Galería de imágenes */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-pink-600 mb-6">Resultados reales</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/fotos/cliente1.jpg" alt="Cliente feliz" className="rounded-xl shadow" />
            <img src="/fotos/cliente2.jpg" alt="Comida saludable" className="rounded-xl shadow" />
            <img src="/fotos/cliente3.jpg" alt="Progreso físico" className="rounded-xl shadow" />
            <img src="/fotos/cliente4.jpg" alt="Plan nutricional" className="rounded-xl shadow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicios;
