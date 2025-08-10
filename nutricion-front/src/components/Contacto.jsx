import React from "react";
import { Mail, Instagram, Linkedin, Phone } from "lucide-react";

const Contacto = () => {
  return (
    <section id="contacto" className="bg-pink-50 py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">Contáctame</h2>
        <p className="text-gray-700 mb-10">
          Estoy aquí para ayudarte a alcanzar tus objetivos. Puedes escribirme o seguirme en redes sociales.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center">
          <a
            href="https://wa.me/56912345678"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white rounded-xl shadow px-6 py-4 hover:bg-pink-100 transition"
          >
            <Phone className="text-pink-500" />
            <span className="text-gray-700 font-medium">+56 9 1234 5678</span>
          </a>

          <a
            href="mailto:fran@email.com"
            className="flex items-center gap-3 bg-white rounded-xl shadow px-6 py-4 hover:bg-pink-100 transition"
          >
            <Mail className="text-pink-500" />
            <span className="text-gray-700 font-medium">fran@email.com</span>
          </a>

          <a
            href="https://www.instagram.com/tu_usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white rounded-xl shadow px-6 py-4 hover:bg-pink-100 transition"
          >
            <Instagram className="text-pink-500" />
            <span className="text-gray-700 font-medium">@tu_usuario</span>
          </a>

          <a
            href="https://www.linkedin.com/in/tu_usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white rounded-xl shadow px-6 py-4 hover:bg-pink-100 transition"
          >
            <Linkedin className="text-pink-500" />
            <span className="text-gray-700 font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
