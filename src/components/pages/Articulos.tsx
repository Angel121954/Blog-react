import { useEffect, useState } from "react";

interface Articulo {
  id: string;
  titulo: string;
  contenido: string;
  imagen: string | null;
  creado_en: string;
}

const Articulos = () => {
  const [articulos, setArticulos] = useState<Articulo[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    consumirApi();
  }, []);

  async function consumirApi() {
    try {
      const peticion = await fetch(
        `https://gihszrgamjgojhzylupt.supabase.co/rest/v1/articulos?order=creado_en.desc`,
        {
          headers: {
            apikey:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpaHN6cmdhbWpnb2poenlsdXB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NjA0NDUsImV4cCI6MjA5MzIzNjQ0NX0.bAhbHGHvLt4BVWyL4laCrRB-8IroV-tXC3pxuoDFqW0",
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpaHN6cmdhbWpnb2poenlsdXB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NjA0NDUsImV4cCI6MjA5MzIzNjQ0NX0.bAhbHGHvLt4BVWyL4laCrRB-8IroV-tXC3pxuoDFqW0`,
          },
        },
      );
      const datos = await peticion.json();
      setArticulos(datos);
    } catch (error) {
      console.error("Error al consumir Supabase:", error);
    } finally {
      setCargando(false);
    }
  }

  if (cargando) {
    return (
      <div className="flex items-center justify-center h-40 text-gray-500">
        <p>Cargando artículos...</p>
      </div>
    );
  }

  if (articulos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2 text-gray-400">
        <span className="text-4xl">📭</span>
        <p className="text-sm">No hay artículos aún. ¡Crea el primero!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {articulos.map((articulo) => (
        <div
          key={articulo.id}
          className="flex flex-col sm:flex-row border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
        >
          <div className="flex-shrink-0 w-full sm:w-32 h-32 sm:h-auto bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <span className="text-white text-3xl">⚽</span>
          </div>
          <div className="flex flex-col justify-center p-4 gap-1">
            <span className="text-xs text-emerald-600 font-semibold uppercase tracking-wide">
              {new Date(articulo.creado_en).toLocaleDateString("es-CO", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
            <h4 className="text-base font-semibold text-gray-800 leading-snug">
              {articulo.titulo}
            </h4>
            <p className="text-sm text-gray-500 line-clamp-2">
              {articulo.contenido}
            </p>
            <button className="mt-2 self-start text-xs text-emerald-600 hover:text-emerald-800 font-medium transition-colors">
              Leer más →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Articulos;
