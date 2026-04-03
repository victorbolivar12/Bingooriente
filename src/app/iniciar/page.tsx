"use client";

import { useEffect, useState } from "react";

// 🧠 TIPOS
interface Configuracion {
  titulo: string;
  descripcion: string;
  fecha: string;
  precio_carton: number;
  monto_sorteo: number;
  numero_cartones: number;
}

interface Banco {
  banco: string;
  telefono: string;
  cedula: string;
}

export default function AdminPage() {
  const [config, setConfig] = useState<Configuracion>({
    titulo: "",
    descripcion: "",
    fecha: "",
    precio_carton: 0,
    monto_sorteo: 0,
    numero_cartones: 0,
  });

  const [bank, setBank] = useState<Banco>({
    banco: "",
    telefono: "",
    cedula: "",
  });

  const [mensaje, setMensaje] = useState<string>("");
  const [Loading, setLoading] = useState<boolean>(false);

  // 🔄 CARGAR DATOS
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [configRes, bankRes] = await Promise.all([
          fetch("/api/configuracion"),
          fetch("/api/banco"),
        ]);

        const configData: Configuracion = await configRes.json();
        const bankData: Banco = await bankRes.json();

        setConfig(configData);
        setBank(bankData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🧾 HANDLERS
  const handleConfigChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setConfig({
      ...config,
      [name]:
        name === "precio_carton" || name === "numero_cartones"
          ? Number(value)
          : value,
    });
  };

  const handleBankChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBank({ ...bank, [name]: value });
  };

  // 💾 GUARDAR
  const handleSave = async () => {
    try {
      setLoading(true)
      await Promise.all([
        fetch("/api/configuracion", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(config),
        }),
        fetch("/api/banco", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bank),
        }),
      ]);
      setLoading(false)
      setMensaje("✅ Datos actualizados correctamente");
    } catch (error) {
      console.error(error);
      setMensaje("❌ Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 REINICIAR
  const handleResetGame = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/iniciar-sorteo", { method: "POST" });
      const data: { message: string } = await res.json();
      setMensaje(data.message);
    } catch (error) {
      console.error(error);
      setMensaje("❌ Error al reiniciar el juego");
    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="w-full mx-auto p-6 md:px-20 my-5 rounded-lg text-white">

      {Loading && (
        <div className="fixed sm:w-84 bottom-4 right-4 bg-yellow-600 border-2 border-white text-white px-4 py-2 rounded shadow-lg z-50 font-light animate-fade-up">
          <span className="font-bold">CARGANDO!</span> <br />
          Esto puede tardar unos minutos...
        </div>
      )}

      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        PANEL DE ADMINISTRACIÓN
      </h1>

      {/* CONFIGURACIÓN */}
      <div className="bg-white p-6 rounded-lg mb-6 shadow-lg">
        <h2 className="text-xl font-bold text-yellow-500 mb-4">
          CONFIGURACIÓN
        </h2>
        <p className="text-gray-700 mb-2">Titulo para la pagina principal</p>
        <input
          type="text"
          name="titulo"
          value={config.titulo}
          onChange={handleConfigChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Descripcion para la pagina principal</p>
        <textarea
          name="descripcion"
          value={config.descripcion}
          onChange={handleConfigChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Fecha del sorteo</p>
        <input
          type="date"
          name="fecha"
          value={config.fecha}
          onChange={handleConfigChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Precio por cartón</p>
        <input
          type="number"
          name="precio_carton"
          value={config.precio_carton}
          onChange={handleConfigChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Monto del sorteo</p>
        <input
          type="number"
          name="monto_sorteo"
          value={config.monto_sorteo}
          onChange={handleConfigChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Número de cartones disponibles</p>
        <input
          type="number"
          name="numero_cartones"
          value={config.numero_cartones}
          onChange={handleConfigChange}
          className="w-full p-2 border border-[#8E8989] rounded text-black bg-white"
        />
      </div>

      {/* BANCO */}
      <div className="bg-white p-6 rounded-lg mb-6 shadow-lg">
        <h2 className="text-xl font-bold text-yellow-500 mb-4">
          DATOS DE BANCO
        </h2>

        <p className="text-gray-700 mb-2">Nombre del banco</p>
        <input
          type="text"
          name="banco"
          value={bank.banco}
          onChange={handleBankChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Número de teléfono</p>
        <input
          type="text"
          name="telefono"
          value={bank.telefono}
          onChange={handleBankChange}
          className="w-full p-2 mb-3 border border-[#8E8989] rounded text-black bg-white"
        />

        <p className="text-gray-700 mb-2">Número de cédula</p>
        <input
          type="text"
          name="cedula"
          value={bank.cedula}
          onChange={handleBankChange}
          className="w-full p-2 border border-[#8E8989] rounded text-black bg-white"
        />
      </div>

      {/* BOTONES */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleSave}
          className="w-full bg-yellow-500 text-white py-2 rounded font-bold hover:bg-yellow-600 transition"
        >
          Guardar cambios
        </button>

        <button
          onClick={handleResetGame}
          className="w-full bg-red-600 text-white py-2 rounded font-bold hover:bg-red-700 transition"
        >
          Reiniciar juego
        </button>
      </div>

      {/* MENSAJE */}
      {mensaje && (
        <div className="mt-4 bg-yellow-600 border-2 border-white text-white px-4 py-2 rounded shadow-lg">
          {mensaje}
        </div>
      )}
    </div>
  );
}