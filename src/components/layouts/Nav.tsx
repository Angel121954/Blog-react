import { NavLink } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="flex bg-gray-800 h-auto p-2 text-gray-300 justify-evenly mb-1.5">
      <ul className="flex gap-8">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                isActive
                  ? "bg-emerald-600 text-white"
                  : "hover:text-white hover:bg-gray-700"
              }`
            }
          >
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/creararticulo"
            className={({ isActive }) =>
              `text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                isActive
                  ? "bg-emerald-600 text-white"
                  : "hover:text-white hover:bg-gray-700"
              }`
            }
          >
            Crear Artículo
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
