"use client";

import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer
      className="relative text-white text-center py-12 overflow-hidden"
    >
      {/* Degradado navideño */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-red-700/60 to-yellow-500/20 z-0"></div>

      {/* Luces navideñas */}
      <div className="absolute inset-0 bg-[url('/lights.png')] bg-repeat opacity-30 animate-pulse pointer-events-none"></div>

      {/* Contenido */}
      <div className="relative z-20 container mx-auto px-4 mt-10">
        {/* Menú de navegación */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 mb-6">
          <Link href="/" className="hover:text-yellow-300 transition">
            Inicio
          </Link>
          <Link href="/Buscar-Carton" className="hover:text-yellow-300 transition">
            Cartones
          </Link>

          <Link href="/">
            <Image
              src="/LOGO.png"
              alt="Logo Bingoriente"
              width={240}
              height={240}
              className="w-36 lg:w-56 drop-shadow-[0_0_15px_gold]"
            />
          </Link>

          <Link href="/Testimonios" className="hover:text-yellow-300 transition">
            Testimonios
          </Link>
          <Link href="/Contacto" className="hover:text-yellow-300 transition">
            Contacto
          </Link>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-yellow-300 w-3/4 mx-auto my-6 drop-shadow-[0_0_10px_gold]"></div>

        {/* Iconos redes sociales */}
        <div className="flex justify-center gap-8 text-3xl mb-6">
          <Link href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-instagram drop-shadow-[0_0_12px_gold]" />
          </Link>
          <Link href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-facebook drop-shadow-[0_0_12px_gold]" />
          </Link>
          <Link href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-whatsapp drop-shadow-[0_0_12px_gold]" />
          </Link>
        </div>

        {/* Derechos reservados */}
        <p className="text-sm text-yellow-200 drop-shadow-[0_0_6px_gold] tracking-wide">
          © BINGORIENTE, 2025. TODOS LOS DERECHOS RESERVADOS
        </p>
      </div>
    </footer>
  );
};

export default Footer;
