import VideoSection from "../components/VideoSection";
import AboutUs from "../components/AboutUs";
import ServiceCategories from "../components/ServiceCategories";
import ClientSection from "../components/ClientSection";
import LogrosSection from "../components/LogrosSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Portada */}
      <VideoSection />

      {/* "Quiénes somos": el botón "Descubre más" de la portada baja hasta aquí */}
      <div id="seccion-siguiente">
        <AboutUs />
      </div>

      {/* Servicios: una tarjeta por categoría */}
      <ServiceCategories />

      {/* Clientes y colaboradores */}
      <ClientSection />

      {/* Reconocimientos */}
      <LogrosSection />
    </div>
  );
};

export default Home;