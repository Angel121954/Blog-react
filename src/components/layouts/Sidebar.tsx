const CATEGORIAS = ["Champions League", "Liga Española", "Selección Colombia", "Transferencias", "Opinión"];

const Sidebar = () => {
  return (
    <aside className="text-gray-700 p-4 basis-1/4 rounded-xl bg-gray-50 shadow-sm border border-gray-100 self-start">
      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3">
        Categorías
      </h3>
      <ul className="flex flex-col gap-1">
        {CATEGORIAS.map((cat) => (
          <li key={cat}>
            <button className="w-full text-left text-sm text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 px-2 py-1.5 rounded-md transition-colors">
              {cat}
            </button>
          </li>
        ))}
      </ul>

      <hr className="my-4 border-gray-200" />

      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3">
        Lo más leído
      </h3>
      <ol className="flex flex-col gap-2">
        {["Messi rompe récord histórico", "El Clásico: análisis", "Copa América 2026"].map(
          (titulo, i) => (
            <li key={i} className="flex gap-2 items-start">
              <span className="text-xs font-bold text-emerald-600 mt-0.5">{i + 1}.</span>
              <span className="text-xs text-gray-600 leading-snug hover:text-emerald-700 cursor-pointer">
                {titulo}
              </span>
            </li>
          )
        )}
      </ol>
    </aside>
  );
};

export default Sidebar;
