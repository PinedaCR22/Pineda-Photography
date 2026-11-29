import type React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { servicePath, services, type Service } from "../data/services";
import SafeImage from "./SafeImage";

// Dos filas que se desplazan solas en sentidos opuestos.
// Cada tarjeta lleva a la página de su servicio.
const half = Math.ceil(services.length / 2);
const rows = [services.slice(0, half), services.slice(half)];

const ServiceCard = ({ service, index, hidden }: { service: Service; index: number; hidden?: boolean }) => (
  <Link
    to={servicePath(service)}
    // La copia que completa el bucle se oculta a lectores de pantalla y al teclado
    aria-hidden={hidden || undefined}
    tabIndex={hidden ? -1 : undefined}
    className="group/card block w-[240px] shrink-0 sm:w-[280px] lg:w-[320px]"
  >
    <div className="relative aspect-[4/5] overflow-hidden bg-line">
      <SafeImage
        src={service.cover}
        alt={service.name}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
      />
      <span className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-lg text-ink opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
        <FiArrowUpRight aria-hidden="true" />
      </span>
    </div>
    <div className="mt-3 flex items-baseline gap-3">
      <span className="text-xs text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
      <span className="text-lg tracking-tight text-ink">{service.name}</span>
    </div>
    <span className="ml-7 text-xs tracking-[0.15em] text-muted uppercase">{service.category}</span>
  </Link>
);

const PhotoCarousel = () => {
  return (
    <section aria-labelledby="trabajos" className="overflow-hidden bg-paper pt-12 pb-20 font-body text-ink md:pt-16 md:pb-24">
      {/* Animación del desplazamiento infinito */}
      <style>{`
        @keyframes pp-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* Encabezado */}
      <div className="mx-auto mb-12 flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:mb-16 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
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
        <Link
          to="/services"
          className="flex items-center gap-2 border-b border-ink pb-1 text-[15px] font-medium transition-opacity hover:opacity-70"
        >
          Ver todos los servicios
          <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>

      {/* Filas: se pausan al pasar el mouse; con "reducir movimiento" se convierten en scroll manual */}
      <div className="group flex flex-col gap-10">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden motion-reduce:overflow-x-auto">
            <div
              // Duración según la cantidad de tarjetas: así el ritmo es el mismo aunque agregues servicios
              style={{ "--speed": `${row.length * 5}s` } as React.CSSProperties}
              className={`flex w-max gap-4 [animation:pp-marquee_var(--speed)_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none] md:gap-6 ${
                r === 1 ? "[animation-direction:reverse]" : ""
              }`}
            >
              {/* La fila se repite dos veces para que el bucle no tenga cortes */}
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-4 pr-4 md:gap-6 md:pr-6">
                  {row.map((service, i) => (
                    <ServiceCard
                      key={service.slug}
                      service={service}
                      index={r * half + i}
                      hidden={copy === 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoCarousel;