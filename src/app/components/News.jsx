import React from 'react';
import Image from "next/image";

const News = () => {
    return (
        <section className="flex flex-col justify-center items-center md:my-0 bg-[#D98019] relative py-10">
            <h1 className='text-3xl md:text-4xl font-bold mb-4 mt-5 text-white'>LO MAS NUEVO</h1>

            {/* Contenedor de la imagen principal */}
            <div className="relative w-[90%] md:w-[60%]">
                <Image
                    src="/Banner.png"
                    alt="Cartones Bingo"
                    width={2000}
                    height={600}
                    priority // Carga esta imagen rápido
                    className="w-full h-auto rounded-2xl shadow-[0_0_25px_gold] border-2 border-yellow-300 p-2 bg-red-900/40 backdrop-blur"
                />
            </div>

            {/* Decoración Derecha */}
            <div className="hidden md:block absolute top-0 right-0">
                <Image src="/decorate1.png" width={250} height={250} alt="Bingo" />
            </div>

            {/* Decoración Izquierda */}
            <div className="hidden md:block absolute top-0 left-0">
                <Image src="/decorate2.png" width={250} height={250} alt="Bolas de bingo" />
            </div>
        </section>
    );
};

export default News;