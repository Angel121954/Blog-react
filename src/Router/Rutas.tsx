import { Routes, Route, BrowserRouter } from "react-router-dom";
import Header from "../components/layouts/Header";
import Nav from "../components/layouts/Nav";
import Sidebar from "../components/layouts/Sidebar";
import Articulos from "../components/pages/Articulos";
import CrearArticulo from "../components/pages/CrearArticulo";
import Footer from "../components/layouts/Footer";

const Rutas = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Nav />
        {/* Contenido del sitio */}
        <section className="flex flex-row flex-wrap h-lvh p-2">
          <article className="flex flex-wrap flex-col basis-3/4">
            <Routes>
              <Route path="/" element={<Articulos />}></Route>
              <Route path="/articulos" element={<Articulos />}></Route>
              <Route path="/creararticulo" element={<CrearArticulo />}></Route>
            </Routes>
          </article>
          <Sidebar />
        </section>
        <Footer/>
      </BrowserRouter>
    </>
  );
};

export default Rutas;
