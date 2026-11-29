import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import SafeImage from "./SafeImage";
import { serviceCategories, servicesIn } from "../data/services";

// Sección de servicios del inicio: una tarjeta por categoría.
// Cada tarjeta abre /services con esa categoría ya seleccionada.

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

// "Bodas, 15 años, Cumpleaños y más"
const examples = (names: string[]) =>
  names.length > 3 ? `${names.slice(0, 3).join(", ")} y más` : names.join(", ").replace(/, ([^,]*)$/, " y $1");

const ServiceCategories = () => {
  return (
    <section aria-labelledby="trabajos" className="bg-paper pt-12 pb-20 font-body text-ink md:pt-16 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Encabezado */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <motion.div {...reveal()}>
            <p className="mb-6 flex items-center gap-4 text-xs tracking-[0.25em] text-muted uppercase">
              <span>02</span>
              <span className="h-px w-10 bg-line" aria-hidden="true" />
              <span>Servicios</span>
            </p>
            <h2
              id="trabajos"
              className="max-w-2xl text-[clamp(40px,5vw,72px)] leading-[0.95] font-medium tracking-[-0.035em]"
            >
              Parte de nuestro <span className="font-display font-normal italic">trabajo.</span>
            </h2>
          </motion.div>
          <motion.div {...reveal(0.1)}>
            <Link
              to="/services"
              className="flex items-center gap-2 border-b border-ink pb-1 text-[15px] font-medium transition-opacity hover:opacity-70"
            >
              Ver todos los servicios
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Tarjetas de categoría */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {serviceCategories.map((c, i) => {
            const list = servicesIn(c.name);
            return (
              <motion.li key={c.slug} {...reveal(i * 0.08)}>
                <Link
                  to={`/services?categoria=${c.slug}`}
                  className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink p-6 text-white lg:aspect-[3/4]"
                >
                  <SafeImage
                    src={c.cover}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
                  />

                  <span className="absolute top-5 left-6 text-xs text-white/80 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-lg backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                    <FiArrowUpRight aria-hidden="true" />
                  </span>

                  <h3 className="text-3xl leading-none tracking-tight">{c.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {examples(list.map((s) => s.name))}
                  </p>
                  <p className="mt-4 text-xs tracking-[0.15em] text-white/70 uppercase">
                    {list.length} {list.length === 1 ? "servicio" : "servicios"}
                  </p>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ServiceCategories;