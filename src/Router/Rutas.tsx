import { Routes, Route, BrowserRouter } from "react-router-dom";
import Header from "../components/layouts/Header";
import Nav from "../components/layouts/Nav";
import Sidebar from "../components/layouts/Sidebar";
import Articulos from "../components/pages/Articulos";
import CrearArticulo from "../components/pages/CrearArticulo";
import Footer from "../components/layouts/Footer";

const Rutas = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Header />
        <Nav />

        <main className="flex flex-row flex-1 gap-4 p-4 max-w-6xl mx-auto w-full">
          <article className="flex-1 min-w-0">
            <Routes>
              <Route path="/" element={<Articulos />} />
              <Route path="/articulos" element={<Articulos />} />
              <Route path="/creararticulo" element={<CrearArticulo />} />
            </Routes>
          </article>
          <Sidebar />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default Rutas;
