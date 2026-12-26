import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import SafeImage from "../SafeImage";
import { serviceCategories, servicePath, servicesIn } from "../../data/services";

// Página de Servicios: portada + pestañas por categoría + tarjetas.
// La categoría elegida queda en la dirección (/services?categoria=negocios),
// así se puede compartir el enlace con la categoría ya abierta.

const ServiceSelection = () => {
  const [params, setParams] = useSearchParams();
  const active = serviceCategories.find((c) => c.slug === params.get("categoria")) ?? serviceCategories[0];
  const list = servicesIn(active.name);

  const choose = (slug: string) => setParams({ categoria: slug }, { replace: true, preventScrollReset: true });

  return (
    <div className="bg-paper font-body text-ink">
      {/* Portada con foto (el menú va transparente encima, igual que en Inicio) */}
      <section className="relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden bg-ink text-white md:min-h-[540px]">
        <img
          src="/images/PORTADA.jpg"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-32 pb-12 md:px-10 md:pb-16 lg:px-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 text-xs tracking-[0.25em] text-white/80 uppercase"
          >
            Servicios
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-4xl text-[clamp(44px,7vw,104px)] leading-[0.92] font-medium tracking-[-0.04em]"
          >
            ¿Qué momento <span className="font-display font-normal italic">quieres guardar?</span>
          </motion.h1>
        </div>
      </section>

      {/* Pestañas de categoría: en celular, cuadrícula de 2×2 (todas visibles); en pantallas grandes, una fila */}
      <div className="sticky top-[77px] z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div
            role="tablist"
            aria-label="Categorías de servicios"
            className="grid grid-cols-2 gap-x-4 py-2 md:-mb-px md:flex md:gap-10 md:py-0"
          >
            {serviceCategories.map((c) => {
              const selected = c.slug === active.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  role="tab"
                  id={`tab-${c.slug}`}
                  aria-selected={selected}
                  aria-controls="panel-servicios"
                  onClick={() => choose(c.slug)}
                  className={`min-h-11 border-b-2 py-3 text-left text-[15px] transition-colors md:flex md:shrink-0 md:items-baseline md:gap-2 md:py-5 md:text-base md:whitespace-nowrap ${
                    selected ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {c.name}
                  <span className="ml-1.5 text-xs tabular-nums md:ml-0">{servicesIn(c.name).length}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Servicios de la categoría elegida */}
      <section
        id="panel-servicios"
        role="tabpanel"
        aria-labelledby={`tab-${active.slug}`}
        className="mx-auto max-w-[1440px] px-5 pt-12 pb-24 md:px-10 md:pt-16 md:pb-32 lg:px-14"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
              <h2 className="text-[clamp(32px,4vw,52px)] leading-[0.95] font-medium tracking-[-0.035em]">
                {active.name}
              </h2>
              <p className="max-w-sm text-[17px] leading-relaxed text-ink/75">{active.description}</p>
            </div>

            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((s, i) => (
                <li key={s.slug}>
                  <Link to={servicePath(s)} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-line">
                      <SafeImage
                        src={s.cover}
                        alt={s.name}
                        loading="lazy"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-xl tracking-tight">{s.name}</span>
                      </div>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <p className="mt-2 ml-8 line-clamp-2 text-[15px] leading-relaxed text-ink/70">{s.intro[0]}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};

export default ServiceSelection;