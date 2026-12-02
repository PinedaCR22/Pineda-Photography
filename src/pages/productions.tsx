import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowDown, FiArrowUpRight, FiPlay } from "react-icons/fi";
import { FaTiktok} from "react-icons/fa";
import SafeImage from "../components/SafeImage";
import {
  behindTheScenes,
  productions,
  productionTypes,
  tiktok,
  tiktokProfile,
  type Production,
} from "../data/productions";

// Página de Producciones (mismo fondo claro que el resto del sitio).
//   01 — Producciones: trabajos profesionales con filtros (?tipo=negocios ...)
//   02 — En TikTok: franja oscura con el contenido de creador, en formato vertical.
// Todo el contenido se edita en src/data/productions.ts

const WHATSAPP = "https://wa.me/50685042171";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Eyebrow = ({ n, children, className = "text-muted" }: { n: string; children: string; className?: string }) => (
  <p className={`mb-5 text-xs tracking-[0.25em] uppercase ${className}`}>
    {n} — {children}
  </p>
);

const hasTiktokUser = tiktok.user.trim() !== "" && !tiktok.user.startsWith("[");

// Tarjeta horizontal (trabajos profesionales)
const WorkCard = ({ work, typeName }: { work: Production; typeName?: string }) => {
  const Wrapper = work.url ? "a" : "div";
  return (
    <Wrapper
      {...(work.url ? { href: work.url, target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-line">
        <SafeImage
          src={work.image}
          alt={work.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        {work.url && (
          <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-ink group-hover:text-paper">
            <FiPlay className="ml-0.5" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        {typeName && <p className="mb-2 text-[11px] tracking-[0.2em] text-muted uppercase">{typeName}</p>}
        <h3 className="text-xl leading-snug font-medium tracking-[-0.01em] md:text-[22px]">{work.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{work.description}</p>
        {work.url ? (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium underline-offset-4 group-hover:underline">
            Ver video <FiArrowUpRight aria-hidden="true" />
          </span>
        ) : (
          <span className="mt-auto pt-5 text-sm text-muted/70">Video próximamente</span>
        )}
      </div>
    </Wrapper>
  );
};

const Productions = () => {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();

  // Si llegan con #tiktok (p. ej. desde la dirección vieja /productions/reels), bajar a esa sección
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
    return () => window.clearTimeout(t);
  }, [hash]);

  const active = productionTypes.find((t) => t.slug === params.get("tipo")) ?? null;
  const list = active ? productions.filter((p) => p.type === active.slug) : productions;
  const typeName = (slug: string) => productionTypes.find((t) => t.slug === slug)?.name;

  const choose = (slug: string | null) =>
    setParams(slug ? { tipo: slug } : {}, { replace: true, preventScrollReset: true });

  const chips = [
    { slug: null, name: "Todas", count: productions.length },
    ...productionTypes.map((t) => ({
      slug: t.slug,
      name: t.name,
      count: productions.filter((p) => p.type === t.slug).length,
    })),
  ];

  return (
    <div className="bg-paper font-body text-ink">
      {/* ───────── Portada con foto (el menú va transparente encima) ───────── */}
      <section className="relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden bg-ink text-white md:min-h-[620px]">
        <img
          src="/images/producciones/LEGADO.jpg"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/80" />
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-36 pb-12 md:px-10 md:pb-16 lg:px-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 text-xs tracking-[0.25em] text-white/80 uppercase"
          >
            Producciones
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-5xl text-[clamp(44px,7vw,104px)] leading-[0.92] font-medium tracking-[-0.04em]"
          >
            Lugares y marcas, <span className="font-display font-normal italic">contados en video.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Producciones para negocios, artistas y destinos, y el contenido que comparto en TikTok desde los
              lugares que visito.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#producciones"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition hover:bg-white"
              >
                Ver producciones <FiArrowDown aria-hidden="true" />
              </a>
              <a
                href="#tiktok"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-medium transition hover:border-white hover:bg-white/10"
              >
                <FaTiktok aria-hidden="true" /> Contenido en TikTok
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───────── 01 — Producciones ───────── */}
      <section id="producciones" className="scroll-mt-[77px] pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.div {...reveal()} className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow n="01">Producciones</Eyebrow>
              <h2 className="text-[clamp(34px,4.6vw,64px)] leading-[0.98] font-medium tracking-[-0.03em]">
                Trabajo <span className="font-display font-normal italic">profesional</span>
              </h2>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active?.slug ?? "todas"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="max-w-xl text-[15px] leading-relaxed text-muted md:text-base lg:justify-self-end"
              >
                {active
                  ? active.description
                  : "Videos para negocios, artistas, certámenes y destinos: desde la idea y la grabación hasta la edición final."}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Filtros */}
          <div
            role="tablist"
            aria-label="Tipos de producción"
            className="mt-10 flex flex-wrap gap-2 border-b border-line pb-8 md:mt-12"
          >
            {chips.map((c) => {
              const selected = (active?.slug ?? null) === c.slug;
              return (
                <button
                  key={c.name}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => choose(c.slug)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    selected ? "border-ink bg-ink text-paper" : "border-line text-ink/75 hover:border-ink/50 hover:text-ink"
                  }`}
                >
                  {c.name}
                  <span className={`text-xs ${selected ? "text-paper/60" : "text-muted"}`}>{c.count}</span>
                </button>
              );
            })}
          </div>

          {/* Trabajos */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active?.slug ?? "todas"}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-x-8"
            >
              {list.map((w) => (
                <WorkCard key={w.title} work={w} typeName={active ? undefined : typeName(w.type)} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────── 02 — En TikTok (franja oscura, formato vertical) ───────── */}
      <section id="tiktok" className="scroll-mt-[77px] bg-ink pt-14 pb-20 text-paper md:pt-20 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.div {...reveal()} className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow n="02" className="text-paper/60">
                En TikTok
              </Eyebrow>
              <h2 className="text-[clamp(34px,4.6vw,64px)] leading-[0.98] font-medium tracking-[-0.03em]">
                Lugares que <span className="font-display font-normal italic">vale la pena conocer</span>
              </h2>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-[15px] leading-relaxed text-paper/70 md:text-base">
                Parques nacionales, hoteles, tours y restaurantes de Guanacaste, contados como si fueras conmigo.
                ¿Tienes un negocio y quieres que lo visite?{" "}
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper underline underline-offset-4 hover:no-underline"
                >
                  Escríbeme
                </a>
                .
              </p>
              {hasTiktokUser && (
                <a
                  href={tiktokProfile(tiktok.user)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white"
                >
                  <FaTiktok aria-hidden="true" /> Sígueme en TikTok @{tiktok.user}
                </a>
              )}
            </div>
          </motion.div>

          {/* Videos de TikTok (aparecen cuando agregues sus números en src/data/productions.ts).
              En celular se deslizan de lado, como en la app. */}
          {tiktok.videos.length > 0 && (
            <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4 lg:gap-8">
              {tiktok.videos.map((v) => (
                <div
                  key={v.id}
                  className="aspect-[9/16] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-black sm:w-[45%] md:w-auto"
                >
                  <iframe
                    src={`https://www.tiktok.com/player/v1/${v.id}?music_info=0&description=0&rel=0`}
                    title={v.title}
                    loading="lazy"
                    allow="fullscreen; encrypted-media; picture-in-picture"
                    className="h-full w-full border-0"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Detrás de cámara y vlogs */}
          <p className="mt-14 mb-6 text-xs tracking-[0.25em] text-paper/50 uppercase md:mt-16">Detrás de cámara</p>
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:gap-8">
            {behindTheScenes.map((b, i) => {
              const Wrapper = b.url ? "a" : "div";
              return (
                <motion.div {...reveal(i * 0.08)} key={b.title} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                  <Wrapper
                    {...(b.url ? { href: b.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group relative block aspect-[9/14] overflow-hidden rounded-2xl bg-white/5"
                  >
                    <SafeImage
                      src={b.image}
                      alt={b.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    {b.url && (
                      <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-ink">
                        <FiPlay className="ml-0.5" aria-hidden="true" />
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                      <h3 className="text-lg leading-snug font-medium md:text-xl">{b.title}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/70">{b.description}</p>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Productions;