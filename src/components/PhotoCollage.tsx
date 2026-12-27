import { motion, useReducedMotion } from "motion/react";
import { imgUrl } from "../lib/image";

// Collage en movimiento: columnas de fotos que suben y bajan sin parar.
// Se usa en la portada del inicio y en la de Producciones.
// Va un poco inclinado y ampliado para que no se vean los bordes.

// Cada columna sube o baja a su propio ritmo (segundos por vuelta)
const COLUMNS = [
  { direction: "up", speed: 70, className: "flex" },
  { direction: "down", speed: 85, className: "flex" },
  { direction: "up", speed: 78, className: "flex" },
  { direction: "down", speed: 92, className: "hidden md:flex" },
  { direction: "up", speed: 74, className: "hidden lg:flex" },
  { direction: "down", speed: 88, className: "hidden lg:flex" },
] as const;

// Cada columna muestra todas las fotos, pero empezando en una distinta,
// así nunca se ven dos iguales una al lado de la otra.
const rotate = (list: string[], by: number) => list.map((_, i) => list[(i + by) % list.length]);

const PhotoCollage = ({ photos }: { photos: string[] }) => {
  const reduceMotion = useReducedMotion();
  const list = photos.filter((p) => p.trim() !== "");
  if (list.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes collage-up { from { transform: translateY(0) } to { transform: translateY(-50%) } }
        @keyframes collage-down { from { transform: translateY(-50%) } to { transform: translateY(0) } }
      `}</style>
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
            const base = rotate(list, (c * 2 + 1) % list.length);
            let items = base;
            while (items.length < 6) items = [...items, ...base];
            const loop = [...items, ...items]; // doble, para que el giro no tenga cortes

            return (
              <div key={c} className={`w-[32%] shrink-0 md:w-[24%] lg:w-[16%] ${col.className}`}>
                <div
                  className="flex w-full flex-col gap-3 pb-3 will-change-transform motion-reduce:[animation:none] md:gap-4 md:pb-4"
                  style={reduceMotion ? undefined : { animation: `collage-${col.direction} ${col.speed}s linear infinite` }}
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
  );
};

export default PhotoCollage;