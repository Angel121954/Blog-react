import { useEffect, useState } from "react";

interface Articulo {
  id: number;
  titulo: string;
  contenido: string;
  fecha: string;
  imagen: string;
}

const Articulos = () => {
  // lógica del componente
  const [Articulos, setArticulos] = useState<Articulo[]>([]);
  useEffect(() => {
    consumirApi();
  }, []);

  async function consumirApi() {
    const url = "";
    const peticion = await fetch(url, {
      method: "GET",
    });
    const datos = await peticion.json();
    //console.log(datos);

    if (datos.status === "success") {
      setArticulos(datos.articulos);
    }
  }

  // render de componente funcional
  return (
    <>
      {Articulos.length > 1 ? (
        Articulos.map((articulo) => {
          return (
            <>
              <div key={articulo._id} className="flex flex-col m-12">
                <div className="flex flex-col rounded-full sm:flex-row border border-gray-300 py-1 px-1 w-full text-center sm:text-left shadow-2xs">
                  <div className="flex-shrink-0  m-4 w-16 h-16 rounded-full bg-gray-400 self-center"></div>
                  <div className="flex flex-col py-2 pr-2">
                    <h4 className="text-lg font-light">{articulo.titulo}</h4>
                    <p className="text-sm font-hairline">
                      {articulo.contenido}
                      <br />
                      <span>{articulo.fecha}</span>
                    </p>
                  </div>
                </div>
              </div>
            </>
          );
        })
      ) : (
        <h1>No hay datos</h1>
      )}
    </>
  );
};

export default Articulos;
