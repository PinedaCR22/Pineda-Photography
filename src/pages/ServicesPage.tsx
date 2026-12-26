import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import SafeImage from "../components/SafeImage";
import { bookingTerms, getService, servicePath, services } from "../data/services";

// Página única para TODOS los servicios.
// Lee la dirección (/services/boda, /services/cumpleanos, ...) y muestra
// el servicio correspondiente desde src/data/services.ts.

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Eyebrow = ({ n, label }: { n: string; label: string }) => (
  <p className="mb-6 flex items-center gap-4 text-xs tracking-[0.25em] text-muted uppercase">
    <span>{n}</span>
    <span className="h-px w-10 bg-line" aria-hidden="true" />
    <span>{label}</span>
  </p>
);

const ServicePage = () => {
  const { slug } = useParams();
  const service = getService(slug);

  // Dirección que no corresponde a ningún servicio
  if (!service) {
    return (
      <main className="flex min-h-[70vh] flex-col items-start justify-center gap-6 bg-paper px-5 pt-32 font-body text-ink md:px-10 lg:px-14">
        <h1 className="text-5xl font-medium tracking-tight">
          Servicio <span className="font-display font-normal italic">no encontrado.</span>
        </h1>
        <Link to="/services" className="rounded-full bg-ink px-7 py-4 font-medium text-paper">
          Ver todos los servicios
        </Link>
      </main>
    );
  }

  const { name, category, title, intro, includes, packages, note, extraHour, images } = service;
  const related = services.filter((s) => s.category === category && s.slug !== service.slug).slice(0, 3);

  return (
    // key: al pasar de un servicio a otro, las animaciones vuelven a empezar
    <main key={service.slug} className="bg-paper font-body text-ink">
      {/* Encabezado */}
      <section className="mx-auto max-w-[1440px] px-5 pt-32 pb-16 md:px-10 md:pt-40 lg:px-14">
        <motion.nav {...reveal()} aria-label="Ruta" className="mb-8 text-sm text-muted">
          <Link to="/services" className="underline-offset-4 hover:text-ink hover:underline">
            Servicios
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span>{category}</span>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink" aria-current="page">
            {name}
          </span>
        </motion.nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.h1
            {...reveal(0.1)}
            className="text-[clamp(44px,7vw,104px)] leading-[0.92] font-medium tracking-[-0.04em] lg:col-span-7"
          >
            {title.lead} <span className="font-display font-normal italic">{title.accent}</span>
          </motion.h1>
          <motion.div
            {...reveal(0.2)}
            className="flex flex-col gap-4 text-[17px] leading-relaxed text-ink/75 md:text-lg lg:col-span-5"
          >
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Foto principal */}
      <motion.div {...reveal(0.1)} className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SafeImage
          src={images[0]}
          alt={name}
          fetchPriority="high"
          sizes="(min-width: 1440px) 1330px, 100vw"
          className="aspect-[4/3] w-full object-cover md:aspect-[21/9]"
        />
      </motion.div>

      {/* Qué incluye */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
        <motion.div {...reveal()} className="max-w-lg lg:col-span-5 lg:max-w-none">
          <SafeImage
            src={images[1]}
            alt={`${name}: qué incluye`}
            loading="lazy"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </motion.div>
        <motion.div {...reveal(0.1)} className="lg:col-span-6 lg:col-start-7">
          <Eyebrow n="01" label="El servicio" />
          <h2 className="text-[clamp(36px,4.5vw,60px)] leading-[0.95] font-medium tracking-[-0.035em]">
            ¿Qué <span className="font-display font-normal italic">incluye?</span>
          </h2>
          <div className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-ink/75 md:text-lg">
            {includes.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Paquetes: a la izquierda título + tercera foto (fija al bajar), a la derecha los paquetes */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <motion.div {...reveal()} className="lg:sticky lg:top-[117px] lg:col-span-4 lg:self-start">
            <Eyebrow n="02" label="Precios" />
            <h2 className="text-[clamp(36px,4.5vw,60px)] leading-[0.95] font-medium tracking-[-0.035em]">
              Paquetes <span className="font-display font-normal italic">disponibles.</span>
            </h2>
            <SafeImage
              src={images[2]}
              alt={`${name}: paquetes`}
              loading="lazy"
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="mt-8 aspect-[16/10] w-full object-cover lg:aspect-[4/5]"
            />
            {note && (
              <p className="mt-6 text-sm leading-relaxed text-muted">
                <span className="font-medium text-ink">Nota:</span> {note}
              </p>
            )}
          </motion.div>

          <ol className="border-t border-line lg:col-span-8">
            {packages.map((pkg, i) => (
              <motion.li
                key={pkg.name}
                {...reveal(i * 0.08)}
                className="grid gap-5 border-b border-line py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10"
              >
                <div>
                  <span className="text-xs tracking-[0.2em] text-muted uppercase">{pkg.name}</span>
                  <p className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">{pkg.price}</p>
                  {pkg.priceNote && <p className="mt-2 text-sm text-muted">{pkg.priceNote}</p>}
                  {pkg.extras && (
                    // Variantes del mismo paquete con otro precio (ej. "Con Santa")
                    <ul className="mt-5 max-w-xs">
                      {pkg.extras.map((x) => (
                        <li
                          key={x.label}
                          className="flex items-baseline justify-between gap-4 border-t border-line py-2.5 text-sm"
                        >
                          <span className="text-ink/75">{x.label}</span>
                          <span className="font-medium whitespace-nowrap">{x.price}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  {pkg.items && (
                    <ul className="flex flex-col gap-3">
                      {pkg.items.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed text-ink/80">
                          <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-ink" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {pkg.description && <p className="leading-relaxed text-ink/75">{pkg.description}</p>}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Antes de reservar: condiciones generales (se editan en src/data/services.ts → bookingTerms) */}
        <div className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 md:pb-24 lg:px-14">
          <motion.div {...reveal()} className="rounded-2xl bg-paper p-6 md:p-10">
            <p className="text-xs tracking-[0.2em] text-muted uppercase">Antes de reservar</p>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {[...bookingTerms, ...(extraHour ? [`Cada hora extra de cobertura tiene un costo de ${extraHour}.`] : [])].map(
                (term) => (
                  <li key={term} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                    <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-ink" />
                    <span>{term}</span>
                  </li>
                ),
              )}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Llamado a reservar */}
      <section className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-5 py-20 md:px-10 md:py-24 lg:px-14">
        <motion.h2
          {...reveal()}
          className="max-w-2xl text-[clamp(36px,4.5vw,60px)] leading-[0.95] font-medium tracking-[-0.035em]"
        >
          ¿Te interesa este <span className="font-display font-normal italic">servicio?</span>
        </motion.h2>
        <motion.div {...reveal(0.1)} className="flex flex-wrap gap-3">
          <Link
            to={`/contact?servicio=${service.slug}`}
            className="rounded-full bg-ink px-7 py-4 font-medium text-paper transition hover:bg-ink/80"
          >
            Reservar fecha
          </Link>
          <a
            href={`https://wa.me/50685042171?text=${encodeURIComponent(`¡Hola! Me interesa el servicio de ${name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border-[1.5px] border-ink px-7 py-4 font-medium transition hover:bg-ink hover:text-paper"
          >
            <FaWhatsapp aria-hidden="true" />
            Consultar por WhatsApp
          </a>
        </motion.div>
      </section>

      {/* Otros servicios de la misma categoría */}
      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-14">
            <Eyebrow n="03" label={`Más en ${category}`} />
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link to={servicePath(s)} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-line">
                      <SafeImage
                        src={s.cover}
                        alt={s.name}
                        loading="lazy"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 flex items-center justify-between text-lg tracking-tight">
                      {s.name}
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
};

export default ServicePage;