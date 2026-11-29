import VideoSection from "../components/VideoSection";
import AboutUs from "../components/AboutUs";
import PhotoCarousel from "../components/PhotoCarousel";
import ClientSection from "../components/ClientSection";
import LogrosSection from "../components/LogrosSection";

const Home = () => {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Portada */}
      <VideoSection />

      <div id="seccion-siguiente">
        <AboutUs />
      </div>

      <PhotoCarousel />

      <ClientSection />

      <LogrosSection />
    </div>
  );
};

export default Home;