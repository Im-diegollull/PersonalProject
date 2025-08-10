import React from "react";
import foto25 from "../assets/foto25.jpeg";
import comida1 from "../assets/comida1.jpg";
import comida2 from "../assets/comida2.jpg";
import comida3 from "../assets/comida3.jpg";
import { ChevronDown, Apple, HeartHandshake, Star } from "lucide-react";

const Home = () => {
  return (
    <section id="inicio" className="bg-pink-50 min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center py-12">
        
        {/* Texto de bienvenida */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-pink-500 mb-6 leading-tight">
            Bienvenido/a a tu espacio de nutrición integral
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Soy <span className="font-semibold text-pink-500">Francisca Llull</span>, nutricionista titulada y con un <span className="italic">Máster en Nutrición Clínica</span> de la Universidad de Barcelona. Me especializo en ayudar a mujeres a transformar su bienestar desde la alimentación consciente y la educación nutricional.
            <br /><br />
            Aquí no solo encontrarás un plan alimenticio, sino un acompañamiento cercano, realista y adaptado a tus metas, tus tiempos y tu historia.
          </p>

          {/* Botones funcionales */}
          <div className="flex flex-wrap gap-4 mb-6">
            <a href="/agendar" className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-2 rounded-xl transition">Agendar Hora</a>
            <a href="/servicios" className="bg-white border border-pink-400 text-pink-500 px-6 py-2 rounded-xl hover:bg-pink-50 transition">Ver Servicios</a>
            <a href="/contacto" className="bg-white border border-pink-400 text-pink-500 px-6 py-2 rounded-xl hover:bg-pink-50 transition">Contáctame</a>
          </div>

          {/* Iconitos motivacionales */}
          <div className="flex items-center gap-6 text-pink-400 text-sm">
            <div className="flex items-center gap-2">
              <Apple className="w-5 h-5" />
              <span>Nutrición consciente</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5" />
              <span>Apoyo cercano</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span>Cambios reales</span>
            </div>
          </div>
        </div>

        {/* Imagen principal */}
        <div className="flex justify-center">
          <img
            src={foto25}
            alt="Francisca Llull - Nutricionista"
            className="rounded-2xl shadow-xl w-80 md:w-96"
          />
        </div>
      </div>

      {/* Galería de imágenes */}
      <div className="bg-white py-6 px-4">
        <h3 className="text-center text-xl font-semibold text-pink-500 mb-4">Inspiración saludable 🍓</h3>
        <div className="flex justify-center gap-4 flex-wrap">
          <img src={comida1} alt="Comida saludable 1" className="w-40 h-40 object-cover rounded-xl shadow" />
          <img src={comida2} alt="Comida saludable 2" className="w-40 h-40 object-cover rounded-xl shadow" />
          <img src={comida3} alt="Comida saludable 3" className="w-40 h-40 object-cover rounded-xl shadow" />
        </div>
      </div>

    </section>
  );
};

export default Home;
