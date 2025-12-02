"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import WelcomeBingo from "./WelcomeBingo";

const Main = () => {
  const [loading, setLoading] = useState(true);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    const fetchPrecio = async () => {
      try {
        const res = await fetch("/api/configuracion");
        const data = await res.json();
        setTitulo(data.titulo);
        setDescripcion(data.descripcion);
      } catch (error) {
        console.error("Error al obtener datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrecio();
  }, []);

  if (loading) return <WelcomeBingo />;

  return (
    <section
      className="relative bg-center bg-cover h-[550px] flex items-center justify-center text-white px-6 md:px-16 overflow-hidden"
      style={{
        backgroundImage: "url('/background.png')",
      }}
    >
      {/* Capa navideña degradada rojo → dorado */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-800/70 via-red-600/60 to-yellow-500/50"></div>

      {/* Luces navideñas */}
      <div className="absolute inset-0 pointer-events-none animate-pulse opacity-40 bg-[url('/lights.png')] bg-repeat"></div>

      {/* Contenido */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center">
        
        {/* Texto */}
        <div className="flex-1 text-center md:text-left p-6 rounded-xl bg-red-900/40 backdrop-blur-md border border-yellow-300 shadow-[0_0_15px_gold]">

          <h1 className="text-xl md:text-3xl font-extrabold drop-shadow-[0_0_10px_gold] text-yellow-300 tracking-wide mb-4">
            🎄 {titulo} 🎁
          </h1>

          <p className="text-sm md:text-xl text-yellow-100 font-medium mb-6 leading-relaxed drop-shadow">
            {descripcion}
          </p>

          {/* Botón principal */}
          <Link href="/Seleccionar-Carton">
            <button className="w-full bg-gradient-to-r from-yellow-400 to-red-600 hover:from-yellow-500 hover:to-red-700 text-white font-bold py-4 px-6 rounded-full text-xl sm:text-xl shadow-[0_0_15px_gold] border-2 border-yellow-200 transition-all duration-300">
             COMPRAR CARTÓN
            </button>
          </Link>
        </div>

        {/* Imagen lateral */}
        <div className="hidden md:block ml-10 drop-shadow-[0_0_25px_gold]">
          <Image
            src="/img-main.png"
            width={420}
            height={450}
            alt="Cartones Bingo"
          />
        </div>

      </div>

      {/* Botón inferior */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <a
          href="https://chat.whatsapp.com/Lew8T4ogHYj9MUdlHSpiBU"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-red-800 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-t-xl w-90 uppercase shadow-[0_0_10px_white] tracking-wider flex items-center justify-center gap-4 cursor-pointer">
            <Image src="/whatssapp.png" width={22} height={22} alt="WhatsApp" />
            ÚNETE | JUEGA | GANA
          </button>
        </a>
      </div>
    </section>
  );
};

export default Main;
