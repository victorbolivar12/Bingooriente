"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="relative p-5 flex justify-between items-center shadow-xl lg:px-12
      bg-gradient-to-r from-red-800 via-red-700 to-red-900 border-b-4 border-yellow-400"
    >
      {/* Luces navideñas arriba */}
      <div className="absolute top-0 left-0 w-full h-3 bg-[url('/lights.png')] bg-repeat-x opacity-80 animate-pulse pointer-events-none" />

      {/* Nieve suave */}
      <div className="absolute inset-0 bg-[url('/snow.png')] bg-cover opacity-20 pointer-events-none" />

      {/* Logo */}
      <Link href="/">
        <Image
          src="/LOGO.png"
          alt="Logo Bingoriente"
          width={250}
          height={250}
          className="w-40 lg:w-60 cursor-pointer drop-shadow-[0_4px_6px_rgba(255,220,150,0.7)]"
        />
      </Link>

      {/* Botón hamburguesa */}
      <button
        className="md:hidden block text-white focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <Image
            src="/cerrar.png"
            alt="Icono de cerrar"
            width={28}
            height={28}
            className="cursor-pointer invert"
          />
        ) : (
          <Image
            src="/menu.png"
            alt="Icono de menú"
            width={35}
            height={35}
            className="cursor-pointer invert"
          />
        )}
      </button>

      {/* Menú */}
      <ul
        className={`md:flex md:gap-6 absolute bg-red-900/95 z-40 md:static top-16 left-0 w-full md:w-auto shadow-lg md:shadow-none p-5 md:p-0 border-b-4 border-yellow-500 md:border-none transition-all ${
          isOpen ? "block animate-fade-down" : "animate-fade-up hidden"
        }`}
      >
        <li className="p-2.5 rounded-md transition hover:bg-white hover:text-red-700 cursor-pointer">
          <Link href="/Seleccionar-Carton">Comprar</Link>
        </li>
        <li className="p-2.5 rounded-md transition hover:bg-white hover:text-red-700 cursor-pointer">
          <Link href="/Buscar-Carton">Cartones</Link>
        </li>
        <li className="p-2.5 rounded-md transition hover:bg-white hover:text-red-700 cursor-pointer">
          <Link href="/Testimonios">Testimonios</Link>
        </li>
        <li className="p-2.5 rounded-md transition hover:bg-white hover:text-red-700 cursor-pointer">
          <Link href="/Contacto">Contacto</Link>
        </li>
      </ul>

      {/* Copos de nieve animados (decorativo) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute animate-fall-slow left-10 opacity-70 text-white text-xl">❄️</div>
        <div className="absolute animate-fall-medium left-1/2 opacity-70 text-white text-lg">❄️</div>
        <div className="absolute animate-fall-fast right-10 opacity-70 text-white text-2xl">❄️</div>
      </div>
    </nav>
  );
};

export default Navbar;
