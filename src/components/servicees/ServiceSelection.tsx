import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import SafeImage from "../SafeImage";
import { serviceCategories, servicePath, services, servicesIn } from "../../data/services";
import { TesoroCard } from "../Tesoro"; // TEMPORAL: dinámica del tesoro (enero 2027)

// Página de Servicios: portada + pestañas por categoría + tarjetas.
// La categoría elegida queda en la dirección (/services?categoria=negocios),
// así se puede compartir el enlace con la categoría ya abierta.

// Pestaña "Todos": va primero y es la que se abre al entrar. Muestra todo en orden alfabético.
const ALL = {
  slug: "todos",
  name: "Todos",
  description: "Todos los servicios que ofrecemos, en orden alfabético.",
};
const allServices = [...services].sort((a, b) => a.name.localeCompare(b.name, "es"));

const ServiceSelection = () => {
  const [params, setParams] = useSearchParams();
  const category = serviceCategories.find((c) => c.slug === params.get("categoria"));
  const showingAll = !category; // sin categoría en la dirección (o ?categoria=todos) = Todos
  const active = category ?? ALL;
  const list = category ? servicesIn(category.name) : allServices;
  const tabs = [
    { slug: ALL.slug, name: ALL.name, count: services.length },
    ...serviceCategories.map((c) => ({ slug: c.slug, name: c.name as string, count: servicesIn(c.name).length })),
  ];

  const tabsAnchor = useRef<HTMLDivElement>(null); // marca invisible justo antes de la barra de filtros

  // Al elegir una categoría: si ya bajaste, la página sube al inicio de la lista (igual que en Producciones)
  const choose = (slug: string) => {
    setParams({ categoria: slug }, { replace: true, preventScrollReset: true });
    const anchor = tabsAnchor.current;
    if (anchor && anchor.getBoundingClientRect().top < 77) {
      const y = anchor.getBoundingClientRect().top + window.scrollY - 77;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "smooth" }));
    }
  };

  return (
    <div className="bg-paper font-body text-ink">
      {/* Portada con foto (el menú va transparente encima, igual que en Inicio) */}
      <section className="relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden bg-ink text-white md:min-h-[540px]">
        <img src="https://i.ibb.co/DfQm5JCV/1001762469.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/30 to-black/80"
        />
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

      {/* Pestañas de categoría: una sola fila fija arriba al bajar; en celular se desliza de lado (como en Producciones) */}
      <div ref={tabsAnchor} aria-hidden="true" />
      <div className="sticky top-[77px] z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div
            role="tablist"
            aria-label="Categorías de servicios"
            className="-mx-5 flex gap-6 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:gap-10 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((c) => {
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
                  className={`-mb-px flex shrink-0 items-baseline gap-1.5 border-b-2 py-4 text-[15px] whitespace-nowrap transition-colors md:gap-2 md:py-5 md:text-base ${
                    selected ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {c.name}
                  <span className="text-xs tabular-nums">{c.count}</span>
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
                {showingAll ? "Todos los servicios" : active.name}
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
              {/* TEMPORAL: tesoro escondido, solo en Negocios y solo en las fechas de la dinámica */}
              {category?.slug === "negocios" && <TesoroCard index={list.length} />}
            </ul>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};

export default ServiceSelection;