import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { imgUrl } from "../lib/image";

// ─────────────────────────────────────────────────────────────
// FOTOS DE LA PORTADA (collage en movimiento)
// Pega aquí tus 5 enlaces de ImgBB, entre las comillas.
// Las vacías ("") se ignoran.
// Si todas están vacías, se muestra la foto /images/PORTADA.jpg.
// ─────────────────────────────────────────────────────────────
const HERO_PHOTOS: string[] = [
  "https://i.ibb.co/pv1Bt0ZF/1001943630.webp", // 1
  "https://i.ibb.co/01q8LY0/1001796248.webp", // 2
  "https://i.ibb.co/3YPJxhB8/1001811952-1.webp", // 3
  "https://i.ibb.co/YB2Kz2D5/Naza18.webp", // 4
  "https://i.ibb.co/mrxvdB4B/1001267685.webp", // 5
];

const FALLBACK = "/images/PORTADA.jpg";

// Cada columna sube o baja a su propio ritmo (segundos por vuelta)
const COLUMNS = [
  { direction: "up", speed: 70, className: "flex" },
  { direction: "down", speed: 85, className: "flex" },
  { direction: "up", speed: 78, className: "flex" },
  { direction: "down", speed: 92, className: "hidden md:flex" },
  { direction: "up", speed: 74, className: "hidden lg:flex" },
  { direction: "down", speed: 88, className: "hidden lg:flex" },
] as const;

// Animación de entrada: cada bloque aparece un poco después del anterior
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

// Cada columna muestra todas las fotos, pero empezando en una distinta,
// así nunca se ven dos iguales una al lado de la otra.
const rotate = (list: string[], by: number) => list.map((_, i) => list[(i + by) % list.length]);

const VideoSection = () => {
  const reduceMotion = useReducedMotion();
  const photos = HERO_PHOTOS.filter((p) => p.trim() !== "");
  const hasCollage = photos.length > 0;

  const handleScroll = () => {
    document.getElementById("seccion-siguiente")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Portada"
      className="relative isolate flex h-[100svh] min-h-[600px] w-full flex-col justify-end overflow-hidden bg-ink font-body text-white"
    >
      {hasCollage ? (
        <>
          <style>{`
            @keyframes hero-up { from { transform: translateY(0) } to { transform: translateY(-50%) } }
            @keyframes hero-down { from { transform: translateY(-50%) } to { transform: translateY(0) } }
          `}</style>

          {/* Collage: columnas de fotos que suben y bajan sin parar.
              Va un poco inclinado y ampliado para que no se vean los bordes. */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0 -z-20"
          >
            <div className="absolute inset-[-25%] flex -rotate-6 justify-center gap-3 md:gap-4">
              {COLUMNS.map((col, c) => {
                // Se repite la lista para que la columna siempre llene la pantalla
                const base = rotate(photos, (c * 3) % photos.length);
                let items = base;
                while (items.length < 6) items = [...items, ...base];
                const loop = [...items, ...items]; // doble, para que el giro no tenga cortes

                return (
                  <div key={c} className={`w-[32%] shrink-0 md:w-[24%] lg:w-[16%] ${col.className}`}>
                    <div
                      className="flex w-full flex-col gap-3 pb-3 will-change-transform motion-reduce:[animation:none] md:gap-4 md:pb-4"
                      style={
                        reduceMotion
                          ? undefined
                          : { animation: `hero-${col.direction} ${col.speed}s linear infinite` }
                      }
                    >
                      {loop.map((src, i) => (
                        <img
                          key={`${c}-${i}`}
                          src={imgUrl(src, 600)}
                          alt=""
                          loading={i < 3 ? "eager" : "lazy"}
                          fetchPriority={i < 2 ? "high" : "auto"}
                          decoding="async"
                          className={`w-full rounded-md object-cover ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/4]"}`}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </>
      ) : (
        // Sin fotos en la lista: foto fija de respaldo
        <motion.img
          src={FALLBACK}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
      )}

      {/* Oscurecido: más fuerte abajo (para leer el texto) y un poco arriba (para el menú) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-gradient-to-b ${
          hasCollage ? "from-black/65 via-black/45 to-black/90" : "from-black/50 via-black/25 to-black/85"
        }`}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 md:px-10 md:pb-14 lg:px-14">
        <motion.p
          {...fadeUp(0.2)}
          className="mb-5 text-xs tracking-[0.25em] text-white/80 uppercase md:text-[13px]"
        >
          <span className="hidden sm:inline">Fotografía y producción audiovisual · </span>
          Guanacaste, Costa Rica
        </motion.p>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <motion.h1
            {...fadeUp(0.35)}
            className="max-w-4xl text-[clamp(44px,8vw,120px)] leading-[0.92] font-medium tracking-[-0.04em]"
          >
            <span className="block">Fotografiando</span>
            <span className="block font-display font-normal italic">momentos</span>
          </motion.h1>

          <motion.div {...fadeUp(0.55)} className="flex max-w-md flex-col gap-6 lg:max-w-sm lg:pb-3">
            <p className="text-base leading-relaxed text-white/85 md:text-lg">
              Capturamos los momentos más inolvidables con pasión y creatividad, convirtiéndolos en recuerdos
              eternos.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/services"
                className="rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition hover:bg-white/85"
              >
                Ver servicios
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/70 px-6 py-3.5 text-[15px] font-medium transition hover:bg-white hover:text-ink"
              >
                Reservar sesión
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Indicador para bajar a la siguiente sección */}
        <motion.div
          {...fadeUp(0.8)}
          className="mt-10 flex items-center justify-between border-t border-white/25 pt-5 md:mt-14"
        >
          <button
            type="button"
            onClick={handleScroll}
            className="group flex items-center gap-3 text-[13px] tracking-[0.2em] text-white/80 uppercase transition hover:text-white"
          >
            <span className="relative block h-8 w-px overflow-hidden bg-white/30" aria-hidden="true">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-white"
                animate={reduceMotion ? undefined : { y: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              />
            </span>
            Descubre más
          </button>
          <span className="hidden text-[13px] text-white/60 md:block">Pineda Photography</span>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;