import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Services from "./pages/services";

import Productions from "./pages/productions";
import Contact from "./pages/contact";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import Publicidad from "./components/production/Publicidad";
import Audiovisual from "./components/production/Audiovisual";
import Turistico from "./components/production/Turístico";
import Reels from "./components/production/Reels";
import ScrollToTop from "./layout/ScrollToTop";
import ServicePage from "./pages/ServicesPage";

const AppRoutes = () => {
  return (
    <Router>
      {/* Al cambiar de página, empieza siempre desde arriba */}
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Rutas Principales */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/productions" element={<Productions />} />
        <Route path="/contact" element={<Contact />} />

        {/* Servicios: una sola ruta para todos.
            El contenido de cada uno está en src/data/services.ts */}
        <Route path="/services/:slug" element={<ServicePage />} />

        {/* Rutas de Producciones */}
        <Route path="/productions/publicidad" element={<Publicidad />} />
        <Route path="/productions/produccion-audiovisual" element={<Audiovisual />} />
        <Route path="/productions/turisticos" element={<Turistico />} />
        <Route path="/productions/reels" element={<Reels />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default AppRoutes;