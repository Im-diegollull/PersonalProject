import React from "react";
import { CalendarDays, SmilePlus, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import agendarImg from "../assets/agendar.jpg";

const Agendar = () => {
  return (
    <section id="agendar" className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Texto motivacional */}
        <div>
          <h2 className="text-4xl font-bold text-pink-500 mb-4 leading-snug">
            Da el primer paso hacia tu bienestar
          </h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Agenda tu sesión de evaluación y comencemos juntas este camino hacia una alimentación más consciente, saludable y amorosa.
            <br /><br />
            <span className="italic text-pink-400 font-medium">
              La decisión más valiente es priorizarte 💖
            </span>
          </p>

          {/* Botones de agendar */}
          <div className="flex flex-col gap-4 mb-4">
            {/* WhatsApp directo */}
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-pink-400 hover:bg-pink-500 text-white px-6 py-3 rounded-xl transition w-fit"
            >
              <CalendarDays className="w-5 h-5" />
              Agendar por WhatsApp
            </a>

            {/* Agendar en calendario (requiere cuenta) */}
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 border border-pink-400 text-pink-500 hover:bg-pink-50 px-6 py-3 rounded-xl transition w-fit"
            >
              <CalendarDays className="w-5 h-5" />
              Crear cuenta para agendar online
            </Link>
          </div>

          {/* Ya tienes cuenta */}
          <p className="text-sm text-gray-600">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-pink-500 hover:underline inline-flex items-center gap-1">
              Inicia sesión <LogIn className="w-4 h-4" />
            </Link>
          </p>
        </div>

        {/* Imagen motivacional */}
        <div className="flex justify-center">
          <img
            src={agendarImg}
            alt="Agendar consulta"
            className="rounded-2xl shadow-lg w-80 md:w-96 object-cover"
          />
        </div>
      </div>

      {/* Frase final */}
      <div className="text-center mt-12 text-gray-600 italic text-sm flex flex-col items-center gap-2">
        <SmilePlus className="w-6 h-6 text-pink-400" />
        <p>“Cuidarte también es un acto de amor propio.”</p>
      </div>
    </section>
  );
};

export default Agendar;
