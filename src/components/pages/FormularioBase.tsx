import UseFormulario from "../../hooks/useFormulario";

const FormularioBase = () => {
  const { formulario, obtenerDatos, cambiado } = UseFormulario();

  // render del componente
  return (
    <>
      <div className="flex items-center justify-center p-12">
        <div className="mx-auto w-full max-w-[550px] bg-white">
          <h1>Crear Entrada</h1>
          <form onSubmit={obtenerDatos}>
            <div className="mb-5">
              <label className="mb-3 block text-base font-medium text-[#07074D]">
                Titulo
              </label>
              <input
                type="text"
                name="titulo"
                id="titulo"
                placeholder="Ingrese el titulo..."
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                onChange={cambiado}
              />
            </div>
            <div className="mb-5">
              <label className="mb-3 block text-base font-medium text-[#07074D]">
                Contenido
              </label>
              <textarea
                name="contenido"
                id="contenido"
                placeholder="Ingrese el contenido..."
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
                onChange={cambiado}
              />
              <textarea />
            </div>
            <div className="mb-5">
              <label className="mb-3 block text-base font-medium text-[#07074D]">
                Imagen
              </label>
              <input
                type="file"
                name="imagen"
                id="imagen"
                placeholder="Ingrese la imagen..."
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>
            <div>
              <button
                type="submit"
                className="hover:shadow-form w-full rounded-md bg-[#6A64F1] py-3 px-8 text-center text-base font-semibold text-white outline-none"
              >
                Agregar
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default FormularioBase;
