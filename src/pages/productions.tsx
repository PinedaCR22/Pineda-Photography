import { useEffect, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowDown, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiPlay } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";
import SafeImage from "../components/SafeImage";
import { imgSrcSet, imgUrl } from "../lib/image";
import {
  behindTheScenes,
  heroImage,
  productions,
  productionTypes,
  series,
  tiktok,
  tiktokProfile,
  type Production,
  type TikTokVideo,
} from "../data/productions";

// Página de Producciones:
//   Portada con una sola foto (heroImage), igual que en Servicios
//   01 — Producciones: trabajos con filtros por categoría (?tipo=eventos ...).
//        La barra de filtros se queda fija arriba al bajar, como en Servicios.
//        "Voces de Esperanza" es una categoría más, con sus 7 videos.
//   02 — En TikTok: franja oscura con los TikToks y el detrás de cámara
// Todo el contenido se edita en src/data/productions.ts

const SERIES_SLUG = "voces-de-esperanza";
const ALL_SLUG = "todas";
// En "Todas", los trabajos van en orden alfabético
const allProductions = [...productions].sort((a, b) => a.title.localeCompare(b.title, "es"));
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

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

// ───────── Tarjeta de un trabajo ─────────
const WorkCard = ({ work, typeName }: { work: Production; typeName?: string }) => {
  const Wrapper = work.url ? "a" : "div";
  return (
    <Wrapper {...(work.url ? { href: work.url, ...external } : {})} className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-line">
        <SafeImage
          src={work.image}
          alt={work.title}
          loading="lazy"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        {work.url && (
          <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-ink group-hover:text-paper">
            <FiPlay className="ml-0.5" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="mb-2 text-[11px] tracking-[0.2em] text-muted uppercase">
          {work.year}
          {typeName && ` · ${typeName}`}
        </p>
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

// ───────── Tarjeta de un capítulo de la serie ─────────
const EpisodeCard = ({
  label,
  letter,
  description,
  image,
  url,
}: {
  label: string;
  letter?: string;
  description: string;
  image: string;
  url: string | null;
}) => {
  const Wrapper = url ? "a" : "div";
  return (
    <Wrapper {...(url ? { href: url, ...external } : {})} className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-line">
        <SafeImage
          src={image}
          alt={`${series.title}: ${label}`}
          loading="lazy"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        {letter && (
          <span className="absolute top-4 left-4 flex h-14 w-14 items-center justify-center bg-paper font-display text-3xl italic">
            {letter}
          </span>
        )}
        {url && (
          <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-ink group-hover:text-paper">
            <FiPlay className="ml-0.5" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="mb-2 text-[11px] tracking-[0.2em] text-muted uppercase">{label}</p>
        <p className="text-[17px] leading-relaxed text-ink/80">{description}</p>
        {url && (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium underline-offset-4 group-hover:underline">
            {letter ? "Ver capítulo" : "Ver video"} <FiArrowUpRight aria-hidden="true" />
          </span>
        )}
      </div>
    </Wrapper>
  );
};

// ───────── Tarjeta de detrás de cámara ─────────
// Si el enlace es de TikTok, al tocarla el video se reproduce aquí mismo (como los TikToks de arriba).
// Si es de otra red, abre el enlace.
const tiktokIdFrom = (url: string | null) => url?.match(/tiktok\.com\/.*\/video\/(\d+)/)?.[1];

const BackstageCard = ({ item }: { item: (typeof behindTheScenes)[number] }) => {
  const [playing, setPlaying] = useState(false);
  const tiktokId = tiktokIdFrom(item.url);

  if (playing && tiktokId) {
    return (
      <div className="mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-xl bg-black md:max-w-none md:rounded-2xl">
        <iframe
          src={`https://www.tiktok.com/player/v1/${tiktokId}?autoplay=1&music_info=0&description=0&rel=0`}
          title={item.title}
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  const content = (
    <>
      <SafeImage
        src={item.image}
        alt={item.title}
        loading="lazy"
        sizes="(min-width: 768px) 33vw, 100vw"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      {item.url && (
        <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-ink">
          <FiPlay className="ml-0.5" aria-hidden="true" />
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 block p-5 text-left text-white md:p-6">
        <span className="block text-lg leading-snug font-medium md:text-xl">{item.title}</span>
        <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-white/70">{item.description}</span>
      </span>
    </>
  );
  const box =
    "group relative block w-full aspect-[4/3] overflow-hidden rounded-xl bg-white/5 md:aspect-[9/14] md:rounded-2xl";

  if (tiktokId)
    return (
      <button type="button" onClick={() => setPlaying(true)} aria-label={`Reproducir: ${item.title}`} className={box}>
        {content}
      </button>
    );
  if (item.url)
    return (
      <a href={item.url} {...external} className={box}>
        {content}
      </a>
    );
  return <div className={box}>{content}</div>;
};

// ───────── Tarjeta de TikTok ─────────
// Muestra una portada liviana; el reproductor de TikTok se carga solo al tocarla.
// En celular: cuadrícula de 2 columnas (las tarjetas completas, sin cortes).
// En tablet y computadora: una fila que se desliza con flechas.
const TikTokCard = ({ video, index, hiddenOnPhone }: { video: TikTokVideo; index: number; hiddenOnPhone: boolean }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className={`relative aspect-[9/16] overflow-hidden rounded-xl bg-black md:w-[30%] md:shrink-0 md:snap-start md:rounded-2xl lg:w-[23%] ${
        hiddenOnPhone ? "hidden md:block" : ""
      }`}
    >
      {playing ? (
        <iframe
          src={`https://www.tiktok.com/player/v1/${video.id}?autoplay=1&music_info=0&description=0&rel=0`}
          title={video.title}
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.08] p-3.5 text-left text-white transition hover:from-white/[0.12] md:p-6"
          aria-label={`Reproducir: ${video.title}`}
        >
          {/* Portada opcional (campo "image" en productions.ts) */}
          {video.image && (
            <>
              <SafeImage
                src={video.image}
                alt=""
                loading="lazy"
                sizes="(min-width: 1024px) 23vw, (min-width: 768px) 30vw, 50vw"
                className="absolute inset-0 -z-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/80"
              />
            </>
          )}
          <span className="relative flex items-center justify-between">
            <span
              className={`font-display text-3xl italic md:text-5xl ${video.image ? "text-white/70" : "text-white/25"}`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <FaTiktok className="text-base text-white/60 md:text-xl" aria-hidden="true" />
          </span>
          <span className="relative flex h-11 w-11 items-center justify-center self-center rounded-full bg-white text-ink transition group-hover:scale-110 md:h-14 md:w-14">
            <FiPlay className="ml-1 text-lg md:text-xl" aria-hidden="true" />
          </span>
          <span className="relative text-sm leading-snug font-medium md:text-lg">{video.title}</span>
        </button>
      )}
    </div>
  );
};

const Productions = () => {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const tiktokRow = useRef<HTMLDivElement>(null);
  const tabsAnchor = useRef<HTMLDivElement>(null); // marca invisible justo antes de la barra de filtros
  const [showAllTiktoks, setShowAllTiktoks] = useState(false);
  const PHONE_TIKTOKS = 4; // en celular se muestran 4 y el resto con "Ver todos"

  // Si llegan con un #ancla (p. ej. #tiktok desde la dirección vieja /productions/reels), bajar a esa sección
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
    return () => window.clearTimeout(t);
  }, [hash]);

  // Sin filtro en la dirección se abre "Todas"
  const tipo = params.get("tipo") ?? ALL_SLUG;
  const showingSeries = tipo === SERIES_SLUG;
  const showingAll = tipo === ALL_SLUG;
  const active =
    productionTypes.find((t) => t.slug === tipo) ?? (showingSeries || showingAll ? null : productionTypes[0]);
  const list = active ? productions.filter((p) => p.type === active.slug) : allProductions;
  const typeName = (slug: string) => productionTypes.find((t) => t.slug === slug)?.name;

  // Al elegir una categoría: si ya bajaste, la página sube al inicio de la lista
  const choose = (slug: string) => {
    setParams({ tipo: slug }, { replace: true, preventScrollReset: true });
    const anchor = tabsAnchor.current;
    if (anchor && anchor.getBoundingClientRect().top < 77) {
      const y = anchor.getBoundingClientRect().top + window.scrollY - 77;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "smooth" }));
    }
  };

  // Orden de la barra: "Todas" primero, luego las categorías y al final la serie
  const chips = [
    { slug: ALL_SLUG, name: "Todas", count: productions.length },
    ...productionTypes.map((t) => ({
      slug: t.slug,
      name: t.name,
      count: productions.filter((p) => p.type === t.slug).length,
    })),
    { slug: SERIES_SLUG, name: series.title, count: series.episodes.length + 1 },
  ];
  const selectedSlug = showingSeries ? SERIES_SLUG : showingAll ? ALL_SLUG : active!.slug;
  const description = showingSeries
    ? series.description
    : showingAll
      ? "Todos nuestros trabajos, en orden alfabético."
      : active!.description;

  const scrollTiktok = (dir: 1 | -1) =>
    tiktokRow.current?.scrollBy({ left: dir * tiktokRow.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="bg-paper font-body text-ink">
      {/* ───────── Portada (el menú va transparente encima) ───────── */}
      <section className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden bg-ink text-white md:min-h-[660px]">
        {heroImage && (
          <img
            src={imgUrl(heroImage, 1600)}
            srcSet={imgSrcSet(heroImage)}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/30 to-black/80"
        />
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
              Eventos, certámenes, música, negocios y proyectos propios y el contenido que compartimos en Tik Tok de las
              aventuras que vivimos.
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
                key={selectedSlug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="max-w-xl text-[15px] leading-relaxed text-muted md:text-base lg:justify-self-end"
              >
                {description}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Filtros: se quedan fijos arriba al bajar (como en Servicios). En pantallas angostas se deslizan de lado. */}
        <div ref={tabsAnchor} aria-hidden="true" className="mt-10 md:mt-12" />
        <div className="sticky top-[77px] z-30 border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
            <div
              role="tablist"
              aria-label="Categorías de producción"
              className="-mx-5 flex gap-6 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:gap-9 md:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {chips.map((c) => {
                const selected = selectedSlug === c.slug;
                return (
                  <button
                    key={c.name}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => choose(c.slug)}
                    className={`-mb-px flex shrink-0 items-baseline gap-1.5 border-b-2 py-4 text-[15px] whitespace-nowrap transition-colors md:py-5 md:text-base ${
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

        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          {/* Trabajos */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSlug}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-x-8"
            >
              {showingSeries ? (
                <>
                  <EpisodeCard
                    label="Introducción"
                    description={series.intro.description}
                    image={series.intro.image}
                    url={series.intro.url}
                  />
                  {series.episodes.map((ep, i) => (
                    <EpisodeCard
                      key={ep.letter + i}
                      label={`Capítulo ${i + 1} · ${ep.word}`}
                      letter={ep.letter}
                      description={ep.description}
                      image={ep.image}
                      url={ep.url}
                    />
                  ))}
                </>
              ) : (
                <>
                  {list.map((w) => (
                    <WorkCard key={w.title} work={w} typeName={active ? undefined : typeName(w.type)} />
                  ))}
                </>
              )}
            </motion.div>
          </AnimatePresence>
          {showingSeries && (
            <p className="mt-12 text-sm text-muted">
              Producida junto a la {series.partner}, {series.year}.
            </p>
          )}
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
                Nuestro contenido, <span className="font-display font-normal italic">en Tik Tok</span>
              </h2>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-[15px] leading-relaxed text-paper/70 md:text-base">
                Tradiciones, festivales, lugares, sabores y las historias detrás de mis proyectos: mi lado más personal
                como creador de contenido.
              </p>
              <a
                href={tiktokProfile(tiktok.user)}
                {...external}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white"
              >
                <FaTiktok aria-hidden="true" /> Sígueme en TikTok @{tiktok.user}
              </a>
            </div>
          </motion.div>

          {/* Fila de TikToks: se desliza de lado; en computadora también con flechas */}
          {tiktok.videos.length > 0 && (
            <div className="relative mt-10 md:mt-12">
              <div className="mb-4 hidden justify-end gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollTiktok(-1)}
                  aria-label="Videos anteriores"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white"
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTiktok(1)}
                  aria-label="Más videos"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white"
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
              <div
                ref={tiktokRow}
                className="grid grid-cols-2 gap-3 md:flex md:snap-x md:snap-mandatory md:gap-6 md:overflow-x-auto md:scroll-smooth md:pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {tiktok.videos.map((v, i) => (
                  <TikTokCard key={v.id} video={v} index={i} hiddenOnPhone={!showAllTiktoks && i >= PHONE_TIKTOKS} />
                ))}
              </div>
              {!showAllTiktoks && tiktok.videos.length > PHONE_TIKTOKS && (
                <button
                  type="button"
                  onClick={() => setShowAllTiktoks(true)}
                  className="mt-4 w-full rounded-full border border-white/25 py-3 text-sm font-medium transition hover:border-white md:hidden"
                >
                  Ver los {tiktok.videos.length} videos
                </button>
              )}
              <p className="mt-4 text-sm text-paper/40 md:mt-2">
                ¿No carga?{" "}
                <a href={tiktokProfile(tiktok.user)} {...external} className="underline underline-offset-4">
                  Míralos en TikTok
                </a>
                .
              </p>
            </div>
          )}

          {/* Detrás de cámara y vlogs */}
          <p className="mt-14 mb-6 text-xs tracking-[0.25em] text-paper/50 uppercase md:mt-16">Detrás de cámara</p>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6 lg:gap-8">
            {behindTheScenes.map((b, i) => (
              <motion.div {...reveal(i * 0.08)} key={b.title} className="w-full">
                <BackstageCard item={b} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Productions;