"use client";
import React from "react";
import Image from "next/image";

const WelcomeBingo = () => {
  return (
    <div
      className="relative min-h-screen flex flex-col justify-center items-center p-6 sm:p-8 text-center overflow-hidden"    
    >
      {/* Degradado navideño */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/80 via-red-700/60 to-yellow-500/20 z-0"></div>

      {/* Luces navideñas */}
      <div className="absolute inset-0 bg-[url('/lights.png')] bg-repeat opacity-25 animate-pulse z-0"></div>

      {/* ❄️ Efecto de nieve */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="snow-animation"></div>
      </div>

      {/* CONTENIDO */}
      <div className="relative z-20 mt-10">
        <h1 className="text-yellow-300 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-[0_0_15px_gold] tracking-wide mb-4 sm:mb-6">
          Bienvenido a Bingoriente
        </h1>

        <p className="text-white text-xl sm:text-2xl md:text-3xl mb-8 sm:mb-12 drop-shadow-[0_0_10px_white]">
          ¡Que empiece la diversión!
        </p>

        <p className="text-white text-xs sm:text-sm md:text-base px-4 sm:px-6 opacity-90">
          Si tarda mucho en cargar, verifica la conexión a internet e intenta de nuevo.
        </p>
      </div>

      {/* ❄️ Estilos para nieve */}
      <style jsx>{`
        .snow-animation {
          position: absolute;
          top: -10%;
          left: 0;
          width: 100%;
          height: 120%;
          background-image: url('/snow.png');
          background-size: contain;
          animation: snow 12s linear infinite;
          opacity: 0.7;
        }

        @keyframes snow {
          0% {
            transform: translateY(-10%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `}</style>
    </div>
  );
};

export default WelcomeBingo;
