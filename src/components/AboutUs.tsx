import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Fotos que rotan en la sección. Para agregar otra, suma un objeto a la lista.
const images = [
  { src: "/images/QUIENES SOMOS.jpeg", alt: "El equipo de Pineda Photography", label: "El equipo" },
  { src: "/images/PORT.jpg", alt: "El equipo fotografiando en una sesión", label: "En acción" },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const AboutUs = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  // Cambia de foto cada 2.5 s. Se detiene al pasar el mouse o si el usuario prefiere menos movimiento.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setInterval(() => setCurrent((i) => (i + 1) % images.length), 2500);
    return () => clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <section aria-labelledby="quienes-somos" className="bg-paper font-body text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-14 pb-12 md:px-10 md:pt-20 md:pb-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
        {/* Texto */}
        <div className="lg:col-span-5">
          <motion.p {...reveal()} className="mb-6 flex items-center gap-4 text-xs tracking-[0.25em] text-muted uppercase">
            <span>01</span>
            <span className="h-px w-10 bg-line" aria-hidden="true" />
            <span>Quiénes somos</span>
          </motion.p>

          <motion.h2
            {...reveal(0.1)}
            id="quienes-somos"
            className="text-[clamp(40px,5vw,72px)] leading-[0.95] font-medium tracking-[-0.035em]"
          >
            Un equipo apasionado por <span className="font-display font-normal italic">contar historias.</span>
          </motion.h2>

          <motion.div {...reveal(0.2)} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-ink/75 md:text-lg">
            <p>
              Somos una empresa especializada en fotografía y producción audiovisual, dedicada a capturar y contar
              historias de manera única y creativa.
            </p>
            <p>
              Nuestro equipo está conformado por profesionales apasionados por el arte visual. Nuestro objetivo es
              ofrecer resultados que no solo cumplan, sino que superen las expectativas de nuestros clientes,
              inmortalizando momentos y llevando ideas al siguiente nivel.
            </p>
          </motion.div>
        </div>

        {/* Fotos */}
        <motion.figure
          {...reveal(0.15)}
          className="lg:col-span-7"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-line">
            <AnimatePresence initial={false}>
              <motion.img
                key={images[current].src}
                src={images[current].src}
                alt={images[current].alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </AnimatePresence>
          </div>

          {/* Indicadores: también sirven para cambiar de foto a mano */}
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm">
            <span className="text-muted">{images[current].label}</span>
            <div className="flex items-center gap-2">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Ver foto ${i + 1}: ${img.label}`}
                  aria-current={i === current}
                  className="flex h-11 items-center px-1"
                >
                  <span
                    className={`block h-[2px] transition-all duration-500 ${
                      i === current ? "w-10 bg-ink" : "w-5 bg-ink/25 hover:bg-ink/50"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 tabular-nums text-muted">
                {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
            </div>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default AboutUs;