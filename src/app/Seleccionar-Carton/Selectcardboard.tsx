"use client";
import { useState, useEffect } from "react";
import Modal from "./Components/Modal";
import Button from "./Components/Button";
import { useRouter } from "next/navigation";
import Loading from "../components/Loading";

// 🧠 TIPOS
interface Configuracion {
  precio_carton: number;
  monto_sorteo: number;
  fecha: string; // 👈 importante
}

interface Carton {
  id_carton: number;
}

export default function CartonesSelector() {
  const [selectedCarton, setSelectedCarton] = useState<number | null>(null);
  const [selectedCartones, setSelectedCartones] = useState<number[]>([]);
  const [precioSorteo, setPrecioSorteo] = useState<number | null>(null);
  const [cartones, setCartones] = useState<Carton[]>([]);
  const [loading, setLoading] = useState(true);
  const [fechaFormateada, setFechaFormateada] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [precioCarton, setPrecioCarton] = useState<number | null>(null);

  const router = useRouter();

  // 🔥 ÚNICO FETCH LIMPIO
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cartonesRes, configRes] = await Promise.all([
          fetch("/api/cartones"),
          fetch("/api/configuracion"),
        ]);

        const cartonesData = await cartonesRes.json();
        const configData: Configuracion = await configRes.json();

        setCartones(cartonesData.cartones);
        setPrecioCarton(configData.precio_carton);
        setPrecioSorteo(configData.monto_sorteo);

        // ✅ FORMATEAR FECHA BIEN
        if (configData.fecha) {
          let fechaObj: Date;

          // Caso 1: formato YYYY-MM-DD (MySQL)
          if (configData.fecha.includes("-")) {
            fechaObj = new Date(configData.fecha);
          } 
          // Caso 2: formato DD/MM/YYYY
          else if (configData.fecha.includes("/")) {
            const [dia, mes, anio] = configData.fecha.split("/");
            fechaObj = new Date(Number(anio), Number(mes) - 1, Number(dia));
          } else {
            fechaObj = new Date(configData.fecha);
          }

          const formateada = fechaObj.toLocaleDateString("es-ES", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          });

          setFechaFormateada(formateada);
        }

      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGoToPay = () => {
    const total = selectedCartones.length * (precioCarton ?? 0);
    router.push(
      `/Comprar-Carton?cartones=${JSON.stringify(selectedCartones)}&total=${total}`
    );
  };

  const handleOpenModal = (cartonId: number) => {
    setSelectedCarton(cartonId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSelectCarton = () => {
    if (selectedCarton === null) return;

    if (selectedCartones.includes(selectedCarton)) {
      setSelectedCartones(selectedCartones.filter(id => id !== selectedCarton));
    } else {
      setSelectedCartones([...selectedCartones, selectedCarton]);
    }

    setIsModalOpen(false);
  };

  const total = selectedCartones.length * (precioCarton ?? 0);

  return (
    <div className="p-4 sm:px-16 bg-[#950F0F] min-h-screen">
      
      <h2 className="text-center text-white text-2xl font-bold">
        SELECCIONA TUS CARTONES
      </h2>

      <p className="text-center text-white">
        Puedes seleccionar uno o varios cartones
      </p>

      {/* ✅ FECHA MEJORADA */}
      {fechaFormateada && (
        <p className="text-center text-yellow-400 font-semibold mt-2 capitalize">
          📅 Sorteo: {fechaFormateada}
        </p>
      )}

      {loading || precioCarton === null ? (
        <Loading />
      ) : (
        <>
          <div className="grid grid-cols-5 md:grid-cols-15 gap-3 md:gap-5 mt-6">
            {cartones.map((carton) => (
              <button
                key={carton.id_carton}
                className={`w-16 h-16 bg-[#D98019] text-white border border-white rounded-md font-bold ${
                  selectedCartones.includes(carton.id_carton)
                    ? "bg-green-500"
                    : ""
                }`}
                onClick={() => handleOpenModal(carton.id_carton)}
              >
                {carton.id_carton}
              </button>
            ))}
          </div>

          {selectedCartones.length > 0 && (
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md">
              <Button
                className="w-full text-2xl font-semibold text-white py-3 px-6 rounded-xl bg-yellow-500 hover:bg-yellow-600 border-2 border-white"
                onClick={handleGoToPay}
              >
                IR A PAGAR {selectedCartones.length} CARTONES ({total} Bs)
              </Button>
            </div>
          )}

          {selectedCartones.length >= 3 && (
            <div className="fixed w-84 top-4 left-1/2 transform -translate-x-1/2 bg-yellow-600 border-2 border-white text-white px-4 py-2 rounded shadow-lg">
              <span className="font-bold">
                AL CONFIRMAR TU COMPRA DE 3 CARTONES PARTICIPAS POR {precioSorteo} Bs 🎉
              </span>
            </div>
          )}

          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onSelect={handleSelectCarton}
            cartonId={selectedCarton}
          />
        </>
      )}
    </div>
  );
}