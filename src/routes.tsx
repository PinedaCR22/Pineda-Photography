import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home";
import Services from "./pages/services";

import Productions from "./pages/productions";
import Contact from "./pages/contact";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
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

        {/* Producciones: todo vive en /productions (contenido en src/data/productions.ts).
            Las direcciones viejas redirigen a la nueva página con el filtro ya puesto. */}
        <Route path="/productions/publicidad" element={<Navigate to="/productions?tipo=negocios" replace />} />
        <Route path="/productions/produccion-audiovisual" element={<Navigate to="/productions?tipo=musica-y-cultura" replace />} />
        <Route path="/productions/turisticos" element={<Navigate to="/productions?tipo=destinos" replace />} />
        <Route path="/productions/reels" element={<Navigate to="/productions#tiktok" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default AppRoutes;