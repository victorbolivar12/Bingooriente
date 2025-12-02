"use client";

import Image from "next/image";

const HowToPlay = () => {
  return (
    <section
      className="relative text-white py-14 px-6 overflow-hidden"
      style={{
        backgroundImage: "url('/background-christmas.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Degradado navideño */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-800/80 via-red-700/70 to-yellow-500/40 z-0"></div>

      {/* Luces navideñas */}
      <div className="absolute inset-0 bg-[url('/lights.png')] bg-repeat opacity-40 animate-pulse pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto text-center z-20">

        {/* Título */}
        <h2 className="text-2xl md:text-5xl font-extrabold text-yellow-300 drop-shadow-[0_0_12px_gold] tracking-wide mb-12">
          🎁 ¿CÓMO SE JUEGA? 🎄
        </h2>

        {/* Videos */}
        <div className="flex justify-center flex-wrap w-full gap-10">
          <video
            controls
            preload="none"
            className="h-[640px] w-[350px] rounded-xl shadow-[0_0_20px_gold] border-2 border-yellow-300 backdrop-blur-md"
            poster="/poster1.jpg"
          >
            <source src="/VideoInstrucciones.mp4" type="video/mp4" />
          </video>

          <video
            controls
            preload="none"
            className="h-[640px] w-[350px] hidden sm:block rounded-xl shadow-[0_0_20px_gold] border-2 border-yellow-300 backdrop-blur-md"
            poster="/poster2.jpg"
          >
            <source src="/publicidad.mp4" type="video/mp4" />
          </video>
        </div>

        <p className="text-lg md:text-xl mb-10 mt-10 text-yellow-100 drop-shadow">
          Aquí te explicamos todos los pasos que debes seguir para unirte al juego
        </p>

        {/* Contenedor de los pasos */}
        <div className="grid md:grid-cols-2 gap-8 text-left text-yellow-100">
          
          {/* Paso 1 */}
          <div className="flex items-center gap-4 p-4 bg-red-900/40 rounded-lg border border-yellow-300 shadow-[0_0_15px_gold]">
            <Image src="/carton.png" width={55} height={55} alt="Cartón" />
            <div>
              <h3 className="font-bold text-xl text-yellow-300">Paso 1:</h3>
              <p>Selecciona el cartón de tu preferencia</p>
            </div>
          </div>

          {/* Paso 2 */}
          <div className="flex items-center gap-4 p-4 bg-red-900/40 rounded-lg border border-yellow-300 shadow-[0_0_15px_gold]">
            <Image src="/payment.png" width={55} height={55} alt="Pago" />
            <div>
              <h3 className="font-bold text-xl text-yellow-300">Paso 2:</h3>
              <p>Paga el cartón a través de un pago móvil</p>
            </div>
          </div>

          {/* Paso 3 */}
          <div className="flex items-center gap-4 p-4 bg-red-900/40 rounded-lg border border-yellow-300 shadow-[0_0_15px_gold]">
            <Image src="/download.png" width={55} height={55} alt="Descargar" />
            <div>
              <h3 className="font-bold text-xl text-yellow-300">Paso 3:</h3>
              <p>Descarga tu cartón para disfrutar del juego</p>
            </div>
          </div>

          {/* Paso 4 */}
          <div className="flex items-center gap-4 p-4 bg-red-900/40 rounded-lg border border-yellow-300 shadow-[0_0_15px_gold]">
            <Image src="/youtube.png" width={55} height={55} alt="YouTube" />
            <div>
              <h3 className="font-bold text-xl text-yellow-300">Paso 4:</h3>
              <p>Bingo en vivo vía YouTube – Todos los días a las 7:00 PM</p>
            </div>
          </div>

          {/* Paso 5 */}
          <div className="flex items-center gap-4 p-4 bg-red-900/40 rounded-lg border border-yellow-300 shadow-[0_0_15px_gold] md:col-span-2">
            <Image src="/auto.png" width={55} height={55} alt="Automático" />
            <div>
              <h3 className="font-bold text-xl text-yellow-300">Paso 5:</h3>
              <p>
                El bingo es automático; no necesitas cantar bingo.  
                Tu cartón participa incluso si no ves la transmisión.
              </p>
            </div>
          </div>
        </div>

        {/* Nota final */}
        <p className="text-sm mt-10 italic text-yellow-200 drop-shadow">
          Todos los pagos se realizan el mismo día o a más tardar la mañana siguiente.  
          Nos comunicamos contigo al número que registraste al comprar.
        </p>
      </div>

    </section>
  );
};

export default HowToPlay;
