import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";
import ScrollToTop from "./layout/ScrollToTop";

// El inicio se carga de una vez; las demás páginas se descargan solo cuando alguien entra a ellas.
// Así la primera visita descarga menos código y la página aparece más rápido.
const Services = lazy(() => import("./pages/services"));
const ServicePage = lazy(() => import("./pages/ServicesPage"));
const Productions = lazy(() => import("./pages/productions"));
const Contact = lazy(() => import("./pages/contact"));
const WebDevelopment = lazy(() => import("./pages/web"));

// Mientras se descarga una página: fondo del sitio, para que no salte el pie de página
const PageLoading = () => <div className="min-h-screen bg-paper" aria-busy="true" />;

const AppRoutes = () => {
  return (
    <Router>
      {/* Al cambiar de página, empieza siempre desde arriba */}
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<PageLoading />}>
        <Routes>
          {/* Rutas Principales */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/productions" element={<Productions />} />
          <Route path="/desarrollo-web" element={<WebDevelopment />} />
          <Route path="/contact" element={<Contact />} />

          {/* Servicios: una sola ruta para todos.
            El contenido de cada uno está en src/data/services.ts */}
          <Route path="/services/:slug" element={<ServicePage />} />

          {/* Producciones: todo vive en /productions (contenido en src/data/productions.ts).
            Las direcciones viejas redirigen a la nueva página con el filtro ya puesto. */}
          <Route path="/productions/publicidad" element={<Navigate to="/productions?tipo=negocios" replace />} />
          <Route
            path="/productions/produccion-audiovisual"
            element={<Navigate to="/productions?tipo=musica-y-folclor" replace />}
          />
          <Route path="/productions/turisticos" element={<Navigate to="/productions?tipo=proyectos-propios" replace />} />
          <Route path="/productions/reels" element={<Navigate to="/productions#tiktok" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </Router>
  );
};

export default AppRoutes;