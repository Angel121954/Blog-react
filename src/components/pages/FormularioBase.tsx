import { useState } from "react";
import UseFormulario from "../../hooks/useFormulario";

const FormularioBase = () => {
  const { formulario, cambiado } = UseFormulario();
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState<{
    tipo: "ok" | "error";
    texto: string;
  } | null>(null);

  const enviarArticulo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { titulo, contenido } = formulario as {
      titulo?: string;
      contenido?: string;
    };

    if (!titulo || !contenido) {
      setMensaje({
        tipo: "error",
        texto: "El título y el contenido son obligatorios.",
      });
      return;
    }

    setEnviando(true);
    setMensaje(null);

    try {
      const res = await fetch(
        `https://gihszrgamjgojhzylupt.supabase.co/rest/v1/articulos`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpaHN6cmdhbWpnb2poenlsdXB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NjA0NDUsImV4cCI6MjA5MzIzNjQ0NX0.bAhbHGHvLt4BVWyL4laCrRB-8IroV-tXC3pxuoDFqW0",
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpaHN6cmdhbWpnb2poenlsdXB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NjA0NDUsImV4cCI6MjA5MzIzNjQ0NX0.bAhbHGHvLt4BVWyL4laCrRB-8IroV-tXC3pxuoDFqW0`,
            Prefer: "return=representation",
          },
          body: JSON.stringify({ titulo, contenido }),
        },
      );

      if (res.ok) {
        setMensaje({ tipo: "ok", texto: "¡Artículo publicado correctamente!" });
        (e.target as HTMLFormElement).reset();
      } else {
        const err = await res.json();
        console.error(err);
        setMensaje({
          tipo: "error",
          texto: "Error al publicar. Revisa la consola.",
        });
      }
    } catch (error) {
      console.error(error);
      setMensaje({ tipo: "error", texto: "Error de conexión con Supabase." });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex items-start justify-center p-8">
      <div className="w-full max-w-[550px] bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Crear Entrada</h1>

        {mensaje && (
          <div
            className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${
              mensaje.tipo === "ok"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={enviarArticulo} className="flex flex-col gap-5">
          <div>
            <label
              htmlFor="titulo"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Título
            </label>
            <input
              type="text"
              name="titulo"
              id="titulo"
              placeholder="Ingrese el título..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-4 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition"
              onChange={cambiado}
            />
          </div>

          <div>
            <label
              htmlFor="contenido"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Contenido
            </label>
            <textarea
              name="contenido"
              id="contenido"
              rows={5}
              placeholder="Ingrese el contenido del artículo..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 px-4 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition resize-none"
              onChange={cambiado}
            />
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 py-2.5 px-8 text-sm font-semibold text-white transition-colors duration-200"
          >
            {enviando ? "Publicando..." : "Publicar artículo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormularioBase;
