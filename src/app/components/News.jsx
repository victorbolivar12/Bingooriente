import React from "react";
import Image from "next/image";

const News = () => {
  return (
    <section
      className="relative flex flex-col justify-center items-center py-5 px-6 overflow-hidden text-white"
    >
      {/* Contenido */}
      <h1 className="relative z-20 text-2xl md:text-5xl font-extrabold text-yellow-300 tracking-wide drop-shadow-[0_0_10px_gold] mb-10 mt-14 text-center">
        🎅 LO MÁS NUEVO 🎄
      </h1>

      <div className="w-full md:w-[60%] z-20">
        <Image
          src="/Banner.jpeg"
          alt="Cartones Bingo"
          width={2000}
          height={600}
          className="w-full h-auto rounded-2xl shadow-[0_0_25px_gold] border-2 border-yellow-300 p-2 bg-red-900/40 backdrop-blur"
        />
      </div>


      {/* Decoraciones Laterales */}
      <div className="hidden md:block absolute top-0 right-0 z-20">
        <Image
          src="/decorate1.png"
          width={260}
          height={260}
          alt="Decoración navideña derecha"
          className="drop-shadow-[0_0_12px_gold]"
        />
      </div>

      <div className="hidden md:block absolute top-0 left-0 z-20">
        <Image
          src="/decorate2.png"
          width={260}
          height={260}
          alt="Decoración navideña izquierda"
          className="drop-shadow-[0_0_12px_gold]"
        />
      </div>

    </section>
  );
};

export default News;
