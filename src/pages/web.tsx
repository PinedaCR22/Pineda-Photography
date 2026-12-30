import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiCreditCard,
  FiGlobe,
  FiHome,
  FiImage,
  FiLifeBuoy,
  FiMonitor,
  FiMousePointer,
  FiPenTool,
  FiSearch,
  FiShoppingBag,
  FiShoppingCart,
  FiSmartphone,
  FiTablet,
  FiUser,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SafeImage from "../components/SafeImage";

import { imgSrcSet, imgUrl } from "../lib/image";
import { services } from "../data/services";
import { heroImage, included, offers, projects, screenDemos, steps, type Offer, type WebProject } from "../data/web";
import { PixelChat, PixelLauncher } from "../components/pixel";

// =====================================================================
// Página de Desarrollo web (/desarrollo-web)
// A propósito se ve distinta al resto del sitio: fondo oscuro, estilo editorial,
// el amarillo del logo como "resaltador" y animaciones que DEMUESTRAN lo que se ofrece.
//
//   Portada con una "pantalla en vivo": un negocio distinto en cada aparato
//   I — Qué hacemos (página web, tienda en línea, sistema administrativo, con animaciones)
//   Incluido en todos los proyectos
//   II — Proyectos (teléfono, tableta y computadora)
//   III — Cómo trabajamos (línea de tiempo que se llena al bajar)
//   IV — Pregúntale a Pixel (asistente virtual, ver src/components/Pixel.tsx)
//   Cierre con botón de cotizar
// Todo el texto se edita en src/data/web.ts
// =====================================================================

const QUOTE = "/contact?servicio=desarrollo-web";

// Fotos de las maquetas: la URL que pongas en src/data/web.ts, o mientras tanto
// una portada de Servicios (cada espacio usa una distinta para que haya variedad)
const FALLBACK = services.map((s) => s.cover).filter(Boolean);
const pic = (url: string, slot: number, w = 600) => imgUrl(url || FALLBACK[slot % FALLBACK.length], w);
const WHATSAPP = `https://wa.me/50685042171?text=${encodeURIComponent("¡Hola! Me interesa cotizar un proyecto web.")}`;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: EASE },
});

const ROMAN = ["I", "II", "III", "IV", "V"];

// Encabezado de sección: número romano en cursiva + nombre de la sección
const Eyebrow = ({ n, children }: { n: number; children: string }) => (
  <p className="mb-6 flex items-baseline gap-3 border-t border-white/15 pt-5 text-sm text-paper/60">
    <span className="font-display text-2xl text-paper italic">{ROMAN[n - 1]}.</span>
    {children}
  </p>
);

// Resaltador amarillo: se "pinta" detrás de la palabra al aparecer en pantalla
// (el observador va en la palabra, no en el bloque amarillo, que empieza con ancho 0)
const Mark = ({ children, delay = 0.3 }: { children: React.ReactNode; delay?: number }) => (
  <motion.span
    className="relative inline-block px-[0.12em] text-ink"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-40px" }}
  >
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 top-[0.12em] bottom-[0.02em] origin-left -skew-x-6 bg-gold"
      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    />
    <span className="relative">{children}</span>
  </motion.span>
);

const SectionTitle = ({ lead, accent }: { lead: string; accent: string }) => (
  <h2 className="text-[clamp(34px,4.6vw,64px)] leading-[1.02] font-medium tracking-[-0.03em]">
    {lead}{" "}
    <span className="font-display font-normal italic">
      <Mark>{accent}</Mark>
    </span>
  </h2>
);

// Animaciones con CSS (se apagan solas si la persona pidió reducir movimiento)
const Keyframes = () => (
  <style>{`
    @keyframes web-scroll { 0%, 12% { transform: translateY(0) } 88%, 100% { transform: translateY(-58%) } }
    @keyframes web-pan { 0%, 12% { object-position: 50% 0% } 88%, 100% { object-position: 50% 100% } }
    @keyframes web-bar { 0%, 100% { transform: scaleY(.35) } 50% { transform: scaleY(1) } }
    @keyframes web-cursor {
      0% { transform: translate(150px, 130px); opacity: 0 } 8% { opacity: 1 }
      34% { transform: translate(0, 0) scale(1) } 38% { transform: translate(0, 0) scale(.75) }
      42%, 90% { transform: translate(0, 0) scale(1); opacity: 1 } 96%, 100% { transform: translate(0, 0); opacity: 0 }
    }
    @keyframes web-pick { 0%, 37% { outline-color: transparent } 40%, 94% { outline-color: #ffc24b } 100% { outline-color: transparent } }
    @keyframes web-badge { 0%, 40% { transform: scale(0) } 45% { transform: scale(1.3) } 49%, 94% { transform: scale(1) } 100% { transform: scale(0) } }
    @keyframes web-modal { 0%, 50% { opacity: 0 } 55%, 92% { opacity: 1 } 100% { opacity: 0 } }
    @keyframes web-pop { 0%, 50% { transform: scale(.7) } 57% { transform: scale(1.05) } 61%, 100% { transform: scale(1) } }
    @keyframes web-check { 0%, 57% { transform: scale(0) } 64% { transform: scale(1.25) } 68%, 100% { transform: scale(1) } }
    @media (prefers-reduced-motion: reduce) { [class*="anim-"] { animation: none !important } }
  `}</style>
);

// ─────────────────────────────────────────────────────────────
// ESCALADO: las maquetas se dibujan SIEMPRE al mismo tamaño "de diseño" y luego
// se achican (o agrandan un poco) para caber. Así se ven idénticas en un celular
// y en una computadora, solo que más pequeñas.
// ─────────────────────────────────────────────────────────────
const useWidth = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
};

const Scaled = ({ w, h, max = 1, children }: { w: number; h: number; max?: number; children: React.ReactNode }) => {
  const [ref, width] = useWidth<HTMLDivElement>();
  const s = width ? Math.min(max, width / w) : 1;
  return (
    <div ref={ref} className="relative w-full" style={{ height: h * s }}>
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{ width: w, height: h, transform: `translateX(-50%) scale(${s})` }}
      >
        {children}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// PANTALLA EN VIVO (portada)
// Un negocio distinto en cada aparato: cafetería en computadora, boutique en
// tableta y fotografía en teléfono. Usa "container queries": cada página se
// reacomoda según su ancho, como lo haría un sitio real.
// ─────────────────────────────────────────────────────────────
const DEVICES = [
  { id: "desktop", label: "Computadora", Icon: FiMonitor },
  { id: "tablet", label: "Tableta", Icon: FiTablet },
  { id: "phone", label: "Teléfono", Icon: FiSmartphone },
] as const;
type DeviceId = (typeof DEVICES)[number]["id"];

// Marco de cada aparato
const FRAME: Record<DeviceId, string> = {
  desktop: "rounded-xl border border-white/15",
  tablet: "rounded-[26px] border-[8px] border-[#2b2b2b] ring-1 ring-white/15",
  phone: "rounded-[36px] border-[7px] border-[#2b2b2b] ring-1 ring-white/15",
};

// Cuánto se tarda en "armarse" la página (más lento la primera vez)
const BuildDelay = createContext(0.9);

// Bloque que primero es "boceto" gris y luego se llena con el contenido
const Build = ({ i, className = "", children }: { i: number; className?: string; children?: React.ReactNode }) => {
  const reduce = useReducedMotion();
  const base = useContext(BuildDelay);
  return (
    <div className={`relative overflow-hidden rounded-md ${className}`}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-white/10"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: reduce ? 0 : base + i * 0.18, duration: 0.45 }}
      />
      <motion.div
        className="h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : base + 0.1 + i * 0.18, duration: 0.5 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Img = ({ src, className = "" }: { src: string; className?: string }) => (
  <img src={src} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
);

// Computadora: cafetería
const DesktopDemo = () => {
  const d = screenDemos.desktop;
  return (
    <>
      <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 hidden flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-[10px] text-white/40 @sm:block">
          {d.url}
        </span>
      </div>
      <div className="space-y-3 p-3 @sm:p-4">
        <Build i={0} className="h-6">
          <div className="flex h-full items-center justify-between">
            <span className="font-display text-sm text-white italic">{d.brand}</span>
            <span className="hidden gap-3 text-[10px] text-white/50 @md:flex">
              <span>Inicio</span>
              <span>Menú</span>
              <span>Contacto</span>
            </span>
          </div>
        </Build>
        <div className="grid gap-3 @md:grid-cols-[1.1fr_1fr]">
          <Build i={1} className="h-28 @md:h-36">
            <div className="flex h-full flex-col justify-center gap-2">
              <span className="text-lg leading-tight font-medium text-white @md:text-2xl">
                Café de altura, <span className="font-display text-gold italic">hecho aquí.</span>
              </span>
              <span className="text-[10px] leading-snug text-white/50 @md:text-xs">
                Pide en línea y recoge en tienda.
              </span>
              <span className="mt-1 w-fit rounded-full bg-gold px-3 py-1 text-[10px] font-medium text-ink">
                Ver menú
              </span>
            </div>
          </Build>
          <Build i={2} className="hidden h-36 @md:block">
            <Img src={pic(d.hero, 0, 700)} className="rounded-md" />
          </Build>
        </div>
        <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @lg:grid-cols-3">
          {["Capuchino", "Repostería", "Desayuno típico"].map((name, k) => (
            <Build
              key={name}
              i={3 + k}
              className={`h-24 ${k === 2 ? "hidden @lg:block" : ""} ${k === 1 ? "hidden @sm:block" : ""}`}
            >
              <div className="flex h-full gap-2.5 rounded-md bg-white/[0.06] p-2">
                <Img src={pic(d.items[k], 1 + k, 200)} className="!w-16 shrink-0 rounded" />
                <div className="flex flex-1 flex-col justify-end gap-1">
                  <span className="text-[11px] font-medium text-white/85">{name}</span>
                  <span className="h-1.5 w-3/4 rounded bg-white/15" />
                  <span className="mt-1 text-[10px] font-medium text-gold">₡ {(2 + k) * 1500}</span>
                </div>
              </div>
            </Build>
          ))}
        </div>
        <Build i={6} className="h-9">
          <div className="flex h-full items-center justify-between rounded-md border border-white/10 px-3 text-[10px] text-white/60">
            <span>Abierto todos los días · 7 a. m. – 6 p. m.</span>
            <span className="text-gold">Cómo llegar →</span>
          </div>
        </Build>
      </div>
    </>
  );
};

// Tableta: boutique de ropa
const TabletDemo = () => {
  const d = screenDemos.tablet;
  return (
    <div className="space-y-3 p-3 @sm:p-4">
      <Build i={0} className="h-6">
        <div className="flex h-full items-center justify-between">
          <span className="font-display text-base text-white italic">{d.brand}</span>
          <span className="flex items-center gap-3 text-sm text-white/70">
            <FiSearch />
            <span className="relative">
              <FiShoppingBag />
              <span className="absolute -top-1 -right-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-gold text-[7px] font-bold text-ink">
                2
              </span>
            </span>
          </span>
        </div>
      </Build>
      <Build i={1} className="h-28 @sm:h-32">
        <div className="relative h-full overflow-hidden rounded-md">
          <Img src={pic(d.hero, 4, 600)} />
          <div className="absolute inset-0 flex flex-col justify-end bg-black/35 p-3">
            <span className="text-[9px] tracking-[0.15em] text-white/80 uppercase">Nueva colección</span>
            <span className="font-display text-xl leading-tight text-white italic">Verano en la costa</span>
          </div>
        </div>
      </Build>
      <Build i={2} className="h-5">
        <div className="flex h-full gap-1.5 text-[9px]">
          {["Todo", "Bikinis", "Enterizos", "Novedades"].map((c, k) => (
            <span
              key={c}
              className={`flex items-center rounded-full px-2.5 ${k === 0 ? "bg-gold text-ink" : "bg-white/10 text-white/70"}`}
            >
              {c}
            </span>
          ))}
        </div>
      </Build>
      <div className="grid grid-cols-2 gap-2 @sm:grid-cols-3">
        {d.products.map((prod, k) => (
          <Build key={k} i={3 + k} className="h-[130px]">
            <div className="flex h-full flex-col gap-1">
              <div className="min-h-0 flex-1 overflow-hidden rounded">
                <Img src={pic(prod.image, 5 + k, 300)} />
              </div>
              <span className="text-[9px] text-white/80">{prod.name}</span>
              <span className="text-[9px] font-medium text-gold">{prod.price}</span>
            </div>
          </Build>
        ))}
      </div>
    </div>
  );
};

// Teléfono: fotografía
const PhoneDemo = () => {
  const d = screenDemos.phone;
  return (
    <div className="relative flex h-full flex-col">
      {/* Barra de estado con la "isla" del teléfono */}
      <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1 text-[9px] font-semibold text-white">
        <span>9:41</span>
        <span className="absolute top-2 left-1/2 h-[14px] w-16 -translate-x-1/2 rounded-full bg-black" />
        <span className="flex items-center gap-1">
          <span className="flex items-end gap-[1.5px]">
            {[3, 5, 7, 9].map((h) => (
              <span key={h} className="w-[2px] rounded-sm bg-white" style={{ height: h }} />
            ))}
          </span>
          <span className="h-[8px] w-[15px] rounded-[2px] border border-white/80 p-[1px]">
            <span className="block h-full w-3/4 rounded-[1px] bg-white" />
          </span>
        </span>
      </div>

      <div className="flex-1 space-y-2.5 overflow-hidden px-3 pt-2">
        <Build i={0} className="h-5">
          <div className="flex h-full items-center justify-between">
            <span className="font-display text-sm text-white italic">{d.brand}</span>
            <span className="flex flex-col gap-[3px]">
              <span className="h-[2px] w-3.5 bg-white/70" />
              <span className="h-[2px] w-3.5 bg-white/70" />
            </span>
          </div>
        </Build>
        <Build i={1} className="h-44 md:h-48">
          <div className="relative h-full overflow-hidden rounded-xl">
            <Img src={pic(d.hero, 11, 500)} />
            <div className="absolute inset-0 flex flex-col justify-end bg-black/30 p-3">
              <span className="font-display text-lg leading-tight text-white italic">Momentos que se quedan.</span>
              <span className="text-[9px] text-white/75">Bodas · Quince años · Sesiones</span>
            </div>
          </div>
        </Build>
        <Build i={2} className="h-7">
          <span className="flex h-full items-center justify-center rounded-full bg-gold text-[10px] font-medium text-ink">
            Reservar sesión
          </span>
        </Build>
        <Build i={3} className="h-4">
          <div className="flex h-full items-center justify-between text-[9px]">
            <span className="font-medium text-white">Galería</span>
            <span className="text-white/50">Ver todo</span>
          </div>
        </Build>
        <div className="grid grid-cols-2 gap-1.5">
          {d.gallery.map((g, k) => (
            <Build key={k} i={4 + k} className="h-20">
              <Img src={pic(g, 12 + k, 250)} className="rounded" />
            </Build>
          ))}
        </div>
      </div>

      {/* Menú inferior de la app */}
      <div className="flex items-center justify-around border-t border-white/10 bg-[#1a1a1a] pt-2 pb-1 text-sm text-white/45">
        <FiHome className="text-gold" />
        <FiImage />
        <FiCalendar />
        <FiUser />
      </div>
      <span className="mx-auto mb-1.5 h-1 w-16 rounded-full bg-white/50" />
    </div>
  );
};

const DEMOS: Record<DeviceId, () => React.JSX.Element> = {
  desktop: DesktopDemo,
  tablet: TabletDemo,
  phone: PhoneDemo,
};

// Tamaño "de diseño" de cada aparato (en píxeles). Se escala para caber en la pantalla.
const SIZE: Record<DeviceId, { w: number; h: number }> = {
  desktop: { w: 720, h: 440 },
  tablet: { w: 440, h: 460 },
  phone: { w: 236, h: 460 },
};

const LiveScreen = () => {
  const [device, setDevice] = useState<DeviceId>("desktop");
  const [changed, setChanged] = useState(false);
  const [boxRef, boxWidth] = useWidth<HTMLDivElement>();

  // Cuánto se achica cada aparato para caber (nunca se agranda)
  const fit = (d: DeviceId) => (boxWidth ? Math.min(1, boxWidth / SIZE[d].w) : 1);
  const { w, h } = SIZE[device];
  const s = fit(device);

  const Demo = DEMOS[device];

  return (
    <div>
      {/* La altura se ajusta al aparato elegido (con animación solo al cambiar de aparato) */}
      <motion.div
        ref={boxRef}
        className="relative"
        initial={false}
        animate={{ height: h * s }}
        transition={{ duration: changed ? 0.7 : 0, ease: EASE }}
        aria-hidden="true"
      >
        <motion.div
          initial={false}
          animate={{ width: w, height: h, scale: s }}
          transition={{ duration: changed ? 0.7 : 0, ease: EASE }}
          style={{ x: "-50%", transformOrigin: "50% 0%" }}
          className={`@container absolute top-0 left-1/2 overflow-hidden bg-[#1e1e1e] transition-[border-radius] duration-500 ${FRAME[device]}`}
        >
          <BuildDelay.Provider value={changed ? 0.35 : 0.9}>
            <motion.div
              key={device}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Demo />
            </motion.div>
          </BuildDelay.Provider>
        </motion.div>
      </motion.div>

      {/* Botones para cambiar de aparato */}
      <div role="group" aria-label="Ver en" className="mt-5 flex flex-wrap justify-center gap-2">
        {DEVICES.map(({ id, label, Icon }) => {
          const selected = device === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setDevice(id);
                setChanged(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs transition min-[380px]:gap-2 min-[380px]:px-4 md:text-sm ${
                selected
                  ? "border-gold bg-gold text-ink"
                  : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              }`}
            >
              <Icon aria-hidden="true" /> {label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// ANIMACIONES de "Qué hacemos"
// ─────────────────────────────────────────────────────────────
const MiniBrowser = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div className="@container flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-[#1e1e1e]">
    <div className="flex items-center gap-1.5 border-b border-white/15 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 truncate rounded bg-white/5 px-2 py-0.5 text-[9px] text-white/40">{url}</span>
    </div>
    <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
  </div>
);

// Página web: un sitio completo que se recorre solo
const MiniWeb = ({ images }: { images: string[] }) => {
  const at = (k: number, w = 500) => pic(images[k] ?? "", 16 + k, w);
  return (
    <MiniBrowser url="www.hotelbrisa.cr">
      <div className="anim-scroll space-y-3 p-3 [animation:web-scroll_9s_ease-in-out_infinite_alternate]">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm text-white italic">Hotel Brisa</span>
          <span className="hidden gap-3 text-[9px] text-white/50 @xs:flex">
            <span>Habitaciones</span>
            <span>Galería</span>
            <span>Reservar</span>
          </span>
        </div>
        <div className="relative h-36 overflow-hidden rounded-md @md:h-44">
          <Img src={at(0, 700)} />
          <div className="absolute inset-0 flex flex-col justify-end bg-black/35 p-3">
            <span className="font-display text-xl text-white italic @md:text-2xl">Despierta frente al mar.</span>
            <span className="mt-2 w-fit rounded-full bg-gold px-3 py-1 text-[9px] font-medium text-ink">
              Reservar ahora
            </span>
          </div>
        </div>
        <div className="space-y-1.5">
          <span className="block text-[11px] font-medium text-white">Nuestras habitaciones</span>
          <span className="block h-1.5 w-full rounded bg-white/15" />
          <span className="block h-1.5 w-4/5 rounded bg-white/15" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((k) => (
            <div key={k} className="space-y-1">
              <div className="h-16 overflow-hidden rounded @md:h-20">
                <Img src={at(k, 250)} />
              </div>
              <span className="block h-1.5 w-2/3 rounded bg-white/25" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 overflow-hidden rounded">
            <Img src={at(4, 300)} />
          </div>
          <div className="flex flex-col justify-center gap-1.5">
            <span className="text-[11px] font-medium text-white">Experiencias</span>
            <span className="h-1.5 w-full rounded bg-white/15" />
            <span className="h-1.5 w-5/6 rounded bg-white/15" />
            <span className="h-1.5 w-2/3 rounded bg-white/15" />
          </div>
        </div>
        <div className="h-20 overflow-hidden rounded">
          <Img src={at(5, 500)} />
        </div>
        <div className="flex items-center justify-between rounded bg-white/[0.06] p-2.5">
          <span className="text-[10px] text-white/70">¿Listo para tus vacaciones?</span>
          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[9px] font-medium text-ink">WhatsApp</span>
        </div>
      </div>
    </MiniBrowser>
  );
};

// Sistema administrativo: panel con resumen, gráfico en movimiento y el equipo
const TEAM = [
  { name: "Andrea M.", role: "Ventas", value: "32 ventas" },
  { name: "Luis R.", role: "Inventario", value: "128 productos" },
  { name: "Sofía C.", role: "Reservas", value: "14 citas" },
];

const MiniSystem = ({ images }: { images: string[] }) => (
  <MiniBrowser url="app.tunegocio.cr">
    <div className="flex h-full flex-col gap-2.5 p-3">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm text-white italic">Panel de control</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/60">Hoy</span>
      </div>
      {/* Resumen del día */}
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Ventas", "₡ 485 000"],
          ["Pedidos", "46"],
          ["Clientes nuevos", "9"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-md bg-white/[0.06] px-2.5 py-2">
            <span className="block text-[8px] text-white/50 uppercase">{label}</span>
            <span className="text-sm font-medium text-white">{value}</span>
          </div>
        ))}
      </div>
      {/* Gráfico */}
      <div className="flex min-h-0 flex-1 items-end gap-1.5 rounded-md bg-white/[0.03] px-2 pt-2">
        {[0.6, 0.9, 0.45, 0.75, 1, 0.55, 0.8, 0.65, 0.95].map((h, i) => (
          <span
            key={i}
            className="anim-bar flex-1 origin-bottom rounded-t bg-gold/80 [animation:web-bar_2.6s_ease-in-out_infinite]"
            style={{ height: `${h * 100}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
      {/* Equipo */}
      <div className="grid grid-cols-3 gap-2">
        {TEAM.map((t, k) => (
          <div key={t.name} className="flex items-center gap-2 rounded-md bg-white/[0.06] p-1.5">
            <div className="h-11 w-9 shrink-0 overflow-hidden rounded">
              <Img src={pic(images[k] ?? "", 20 + k, 120)} />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium text-white">{t.name}</span>
              <span className="block text-[8px] text-white/50">{t.role}</span>
              <span className="mt-0.5 flex items-center gap-1 text-[8px] text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                {t.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </MiniBrowser>
);

type MiniProps = { images: string[]; items?: { name: string; price: string }[] };

// Tienda en línea: la persona elige un producto y aparece "Pago aprobado"
// Nombres y precios por si en web.ts no vienen (items)
const PRODUCTS = [
  { name: "Producto 1", price: "₡20 000" },
  { name: "Producto 2", price: "₡20 000" },
  { name: "Producto 3", price: "₡20 000" },
  { name: "Producto 4", price: "₡20 000" },
  { name: "Producto 5", price: "₡20 000" },
];
const PICKED = 1; // el producto que "elige" el cursor

const MiniStore = ({ images, items = PRODUCTS }: MiniProps) => (
  <MiniBrowser url="www.boutiquemarea.cr">
    <div className="flex h-full flex-col p-3">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm text-white italic">Boutique Marea</span>
        <span className="relative text-base text-white/70">
          <FiShoppingCart />
          <span className="anim-badge absolute -top-1.5 -right-2 flex h-3.5 w-3.5 scale-0 items-center justify-center rounded-full bg-gold text-[8px] font-bold text-ink [animation:web-badge_6s_ease-in-out_infinite]">
            1
          </span>
        </span>
      </div>
      <div className="mt-3 grid flex-1 grid-cols-3 content-start gap-2 @md:grid-cols-5">
        {items.slice(0, 5).map((prod, k) => (
          <div
            key={k}
            className={`relative rounded-md bg-white/[0.06] p-1.5 ${
              k === PICKED
                ? "anim-pick outline-2 outline-offset-1 outline-transparent [animation:web-pick_6s_ease-in-out_infinite]"
                : ""
            }`}
          >
            <div className="aspect-[4/5] overflow-hidden rounded">
              <Img src={pic(images[k] ?? "", 5 + k, 250)} />
            </div>
            <span className="mt-1 block truncate text-[9px] text-white/80">{prod.name}</span>
            <span className="block text-[9px] font-medium text-gold">{prod.price}</span>
            {k === PICKED && (
              <FiMousePointer className="anim-cursor absolute top-1/2 left-1/2 z-10 text-xl text-white opacity-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] [animation:web-cursor_6s_ease-in-out_infinite] [fill:white]" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-md bg-white/[0.06] px-3 py-2">
        <span className="text-[10px] text-white/60">Envíos a todo el país</span>
        <span className="flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[10px] font-medium text-ink">
          <FiCreditCard /> Pagar con tarjeta
        </span>
      </div>
    </div>

    {/* Alerta de "Pago aprobado" */}
    <div className="anim-modal absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 [animation:web-modal_6s_ease-in-out_infinite]">
      <div className="anim-pop flex w-44 flex-col items-center rounded-lg bg-paper px-4 py-4 text-center text-ink [animation:web-pop_6s_ease-in-out_infinite]">
        <span className="anim-check flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#5ec26a] text-xl text-[#5ec26a] [animation:web-check_6s_ease-in-out_infinite]">
          <FiCheck />
        </span>
        <span className="mt-2.5 text-sm font-semibold">¡Pago aprobado!</span>
        <span className="mt-0.5 text-[10px] text-muted">Gracias por tu compra</span>
        <span className="mt-3 rounded bg-ink px-4 py-1 text-[10px] font-medium text-paper">OK</span>
      </div>
    </div>
  </MiniBrowser>
);

const MINIS: Record<Offer["icon"], (props: MiniProps) => React.JSX.Element> = {
  web: MiniWeb,
  system: MiniSystem,
  store: MiniStore,
};

// ─────────────────────────────────────────────────────────────
// VITRINA DE PROYECTOS: cada proyecto en un aparato distinto
// ─────────────────────────────────────────────────────────────
const DEVICE_NAME = { phone: "teléfono", tablet: "tableta", laptop: "computadora" } as const;

// Tamaño real con el que se abre el sitio dentro de cada aparato (luego se escala)
const VIEWPORT = {
  laptop: { w: 1280, h: 800 },
  tablet: { w: 768, h: 1024 },
  phone: { w: 390, h: 845 },
} as const;

// El sitio real dentro del aparato, para navegarlo ahí mismo
const LiveSite = ({ url, title, device }: { url: string; title: string; device: WebProject["device"] }) => {
  const [ref, width] = useWidth<HTMLDivElement>();
  const { w, h } = VIEWPORT[device];
  const s = width ? width / w : 0;
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden bg-white">
      {s > 0 && (
        <iframe
          src={url}
          title={`Sitio de ${title}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute top-0 left-0 origin-top-left border-0"
          style={{ width: w, height: h, transform: `scale(${s})` }}
        />
      )}
    </div>
  );
};

const Showcase = ({ project, live, onLive }: { project: WebProject; live: boolean; onLive: () => void }) => {
  const screen = (
    <>
      <SafeImage
        src={project.image}
        alt={`${project.title} en ${DEVICE_NAME[project.device]}`}
        loading="lazy"
        sizes={project.device === "laptop" ? "(min-width: 1024px) 50vw, 100vw" : "460px"}
        className="anim-pan h-full w-full object-cover object-top [animation:web-pan_14s_ease-in-out_infinite_alternate]"
      />
      {project.url && live && <LiveSite url={project.url} title={project.title} device={project.device} />}
      {/* Botón para abrir el sitio real (solo si el proyecto tiene dirección) */}
      {project.url && !live && (
        <button
          type="button"
          onClick={onLive}
          className="group/live absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent pb-[8%]"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-medium text-ink shadow-lg transition group-hover/live:scale-105 sm:text-sm">
            <FiMousePointer aria-hidden="true" /> Explorar el sitio en vivo
          </span>
        </button>
      )}
    </>
  );

  if (project.device === "phone")
    return (
      <div className="w-full overflow-hidden rounded-[38px] border-[8px] border-[#2b2b2b] ring-1 ring-white/15">
        <div className="relative aspect-[9/19.5] bg-white/5">
          {screen}
          <span
            className="pointer-events-none absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black"
            aria-hidden="true"
          />
        </div>
      </div>
    );

  if (project.device === "tablet")
    return (
      <div className="w-full overflow-hidden rounded-[30px] border-[10px] border-[#2b2b2b] ring-1 ring-white/15">
        <div className="relative aspect-[3/4] bg-white/5">{screen}</div>
      </div>
    );

  return (
    <div>
      <div className="rounded-t-xl border border-white/15 bg-[#1e1e1e] p-2 sm:p-2.5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-white/5">{screen}</div>
      </div>
      <div className="mx-[-4%] h-3 rounded-b-xl bg-gradient-to-b from-[#3a3a3a] to-[#1a1a1a]" aria-hidden="true" />
    </div>
  );
};

// Ancho de cada aparato dentro de su columna
const DEVICE_WIDTH = { phone: "w-[min(62%,250px)]", tablet: "w-[min(82%,380px)]", laptop: "w-full" } as const;

// Posición de las etiquetas que flotan alrededor de cada aparato
const TAG_SPOTS = [
  "top-[8%] -left-3 sm:-left-10",
  "top-[44%] -right-3 sm:-right-10",
  "bottom-[12%] -left-3 sm:-left-6",
];

// Proyecto completo: aparato animado + puntos + fotos del detrás de cámaras
const ProjectRow = ({ p, i }: { p: WebProject; i: number }) => {
  const [live, setLive] = useState(false);
  const reduce = useReducedMotion();
  const behind = (p.behind ?? []).filter(Boolean);

  // El aparato entra "acostado" y se endereza mientras la persona baja por la página
  const deviceRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: deviceRef, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const rotateX = useTransform(progress, [0, 1], [24, 0]);
  const scale = useTransform(progress, [0, 1], [0.86, 1]);
  const y = useTransform(progress, [0, 1], [60, 0]);

  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`min-w-0 lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`} style={{ perspective: 1400 }}>
        <motion.div
          ref={deviceRef}
          style={reduce ? undefined : { rotateX, scale, y }}
          className={`relative mx-auto ${DEVICE_WIDTH[p.device]}`}
        >
          <Showcase project={p} live={live} onLive={() => setLive(true)} />

          {/* Etiquetas que aparecen una a una y flotan junto al aparato */}
          {!live &&
            (p.tags ?? []).slice(0, 3).map((tag, k) => (
              <motion.span
                key={tag}
                aria-hidden="true"
                className={`pointer-events-none absolute z-20 ${TAG_SPOTS[k]}`}
                initial={{ opacity: 0, scale: 0.7, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ delay: 0.5 + k * 0.35, type: "spring", stiffness: 260, damping: 18 }}
              >
                <motion.span
                  className="flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-[11px] font-medium whitespace-nowrap text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)] sm:text-xs"
                  animate={reduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: k * 0.6 }}
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold">
                    <FiCheck className="text-[10px]" />
                  </span>
                  {tag}
                </motion.span>
              </motion.span>
            ))}
        </motion.div>

        {live && (
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-paper/60">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" /> Estás navegando el sitio real
            </span>
            <button type="button" onClick={() => setLive(false)} className="underline hover:text-gold">
              Cerrar vista en vivo
            </button>
          </p>
        )}
      </div>

      <motion.div {...reveal(0.1)} className={`min-w-0 lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
        <p className="flex items-baseline gap-3 text-sm text-paper/60">
          <span className="font-display text-2xl text-gold italic">{ROMAN[i]}.</span>
          {p.type}
        </p>
        <h3 className="mt-4 text-[clamp(28px,3vw,40px)] leading-[1.05] font-medium tracking-[-0.02em]">{p.title}</h3>

        {/* Lo que hace el proyecto */}
        <ul className="mt-6 flex flex-col gap-2.5">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-paper/80">
              <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-gold" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Detrás del proyecto: reuniones, visitas, trabajo con el cliente */}
        {behind.length > 0 && (
          <div className="mt-7">
            <p className="text-xs font-medium tracking-[0.12em] text-paper/50 uppercase">Detrás del proyecto</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {behind.slice(0, 3).map((src, k) => (
                <SafeImage
                  key={src}
                  src={src}
                  alt={`${p.title}, detrás del proyecto ${k + 1}`}
                  loading="lazy"
                  sizes="160px"
                  className="aspect-[4/3] w-full rounded-md object-cover"
                />
              ))}
            </div>
          </div>
        )}

        {p.url && (
          <a
            href={p.url}
            {...external}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:border-gold hover:text-gold"
          >
            Visitar sitio <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </motion.div>
    </article>
  );
};

// ─────────────────────────────────────────────────────────────
// LÍNEA DE TIEMPO que se llena al bajar
// ─────────────────────────────────────────────────────────────
const Timeline = () => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative mt-14 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
      {/* Línea base y línea amarilla de avance (horizontal en computadora, vertical en celular) */}
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[7px] w-px bg-white/15 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
      />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-gold lg:hidden"
      />
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute top-[7px] right-0 left-0 hidden h-px origin-left bg-gold lg:block"
      />

      {steps.map((step, i) => (
        <motion.li key={step.title} {...reveal(i * 0.1)} className="relative pl-10 lg:pt-10 lg:pl-0">
          <span className="absolute top-0 left-0 h-[15px] w-[15px] rounded-full border-2 border-gold bg-ink" />
          <p className="text-xs font-medium tracking-[0.12em] text-gold uppercase">
            {i === 0 ? "Día 1" : i === steps.length - 1 ? "Desde 15 días hábiles" : `Paso ${i + 1}`}
          </p>
          <h3 className="mt-3 text-2xl font-medium">{step.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
};

// ─────────────────────────────────────────────────────────────
// PÁGINA
// ─────────────────────────────────────────────────────────────
const includedIcons = [FiPenTool, FiSmartphone, FiSearch, FiGlobe, FiLifeBuoy];

const WebDevelopment = () => {
  // La camarita flotante se esconde cuando el chat ya está en pantalla
  const chatRef = useRef<HTMLElement>(null);
  const chatVisible = useInView(chatRef, { margin: "-20% 0px -20% 0px" });

  return (
    <div className="bg-ink font-body text-paper">
      <Keyframes />
      <PixelLauncher hidden={chatVisible} />

      {/* ───────── Portada ───────── */}
      <section className="relative isolate overflow-hidden">
        {/* Foto de fondo (opcional): se pone en heroImage, en src/data/web.ts */}
        {heroImage && (
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <img
              src={imgUrl(heroImage, 1920)}
              srcSet={imgSrcSet(heroImage)}
              sizes="100vw"
              alt=""
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            {/* Capa oscura para que el texto y la pantalla se lean bien sobre la foto */}
            <div className="absolute inset-0 bg-ink/75" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
          </div>
        )}
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 pt-32 pb-16 md:px-10 md:pt-40 md:pb-24 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-14">
          <div className="min-w-0">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[clamp(44px,6.2vw,96px)] leading-[0.92] font-medium tracking-[-0.04em]"
            >
              Tu negocio, también{" "}
              <span className="font-display font-normal italic">
                <Mark delay={0.9}>en internet.</Mark>
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-7 max-w-lg text-base leading-relaxed text-paper/70 md:text-lg"
            >
              Hoy no basta con solo tener redes sociales: Cuando un cliente busca lo que ofreces, lo primero que revisa es
              internet. Creamos páginas web, tiendas en línea y sistemas a la medida que le dan confianza a tus clientes
              y hacen crecer tu negocio.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link
                to={QUOTE}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition hover:brightness-110"
              >
                Cotizar mi proyecto <FiArrowUpRight aria-hidden="true" />
              </Link>
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:border-white/50"
              >
                Ver proyectos <FiArrowDown aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          >
            <LiveScreen />
          </motion.div>
        </div>
      </section>

      {/* ───────── 01 — Qué hacemos ───────── */}
      <section className="border-t border-white/15 py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.div {...reveal()} className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow n={1}>Qué hacemos</Eyebrow>
              <SectionTitle lead="Soluciones" accent="a tu medida" />
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed text-paper/65 md:text-base lg:justify-self-end">
              Desde una página para dar a conocer tu negocio, hasta una tienda para vender en línea o un sistema para
              administrarlo.
            </p>
          </motion.div>

          <div className="mt-12 md:mt-16">
            {offers.map((o, i) => {
              const Mini = MINIS[o.icon];
              return (
                <motion.article
                  key={o.title}
                  {...reveal(i * 0.06)}
                  className="group grid gap-8 border-t border-white/15 py-10 md:grid-cols-12 md:gap-x-10 md:py-14"
                >
                  <span className="font-display text-5xl leading-none text-paper/30 italic transition-colors duration-500 group-hover:text-gold md:col-span-1 md:text-6xl">
                    {ROMAN[i]}
                  </span>
                  <div className="min-w-0 md:col-span-11 lg:col-span-5">
                    <h3 className="text-3xl font-medium tracking-[-0.02em] md:text-4xl">{o.title}</h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-paper/65">{o.description}</p>
                    <ul className="mt-6 flex flex-col gap-2">
                      {o.examples.map((e) => (
                        <li key={e} className="flex gap-3 text-[15px] leading-relaxed text-paper/80">
                          <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-gold" />
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                    {o.price && (
                      <p className="mt-7 flex items-baseline gap-2.5 border-t border-white/15 pt-5">
                        <span className="text-sm text-paper/60">Desde</span>
                        <span className="font-display text-3xl whitespace-nowrap text-gold italic md:text-4xl">
                          {o.price}
                        </span>
                      </p>
                    )}
                  </div>
                  <div
                    className="w-full min-w-0 md:col-span-11 md:col-start-2 md:max-w-[620px] lg:col-span-6 lg:col-start-7 lg:max-w-none"
                    aria-hidden="true"
                  >
                    <Scaled w={520} h={340} max={1.25}>
                      <Mini images={o.images} items={o.items} />
                    </Scaled>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── Incluido en todos los proyectos ───────── */}
      <section className="border-y border-white/15 py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.h2 {...reveal()} className="text-2xl font-medium tracking-[-0.01em] md:text-3xl">
            Incluido en <span className="font-display font-normal italic">todos</span> los proyectos
          </motion.h2>
          <div className="mt-10 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
            {included.map((item, i) => {
              const Icon = includedIcons[i % includedIcons.length];
              return (
                <motion.div key={item.title} {...reveal(i * 0.12)} className="lg:px-6 lg:first:pl-0">
                  {/* El ícono se "enciende" en amarillo al aparecer */}
                  <motion.span
                    className="block text-2xl"
                    initial={{ color: "rgba(246,244,240,0.35)" }}
                    whileInView={{ color: "#ffc24b" }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                  >
                    <Icon aria-hidden="true" />
                  </motion.span>
                  <h3 className="mt-5 text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-paper/65">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── 02 — Proyectos (vitrina) ───────── */}
      <section id="proyectos" className="scroll-mt-[77px] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.div {...reveal()} className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow n={2}>Proyectos</Eyebrow>
              <SectionTitle lead="Trabajo" accent="realizado" />
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed text-paper/65 md:text-base lg:justify-self-end">
              Algunos de los sitios y sistemas que hemos creado. Y este mismo sitio también: lo diseñamos y programamos
              nosotros.
            </p>
          </motion.div>

          <div className="mt-14 flex flex-col gap-20 md:mt-16 md:gap-28">
            {projects.map((p, i) => (
              <ProjectRow key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 03 — Cómo trabajamos ───────── */}
      <section className="border-t border-white/15 py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.div {...reveal()} className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow n={3}>Cómo trabajamos</Eyebrow>
              <SectionTitle lead="De la idea" accent="a internet" />
            </div>
            <p className="max-w-xl text-[15px] leading-relaxed text-paper/65 md:text-base lg:justify-self-end">
              Cuatro pasos claros, para que sepas en todo momento en qué va tu proyecto.
            </p>
          </motion.div>
          <Timeline />
        </div>
      </section>

      {/* ───────── IV — Pregúntale a Pixel (asistente virtual) ───────── */}
      <section ref={chatRef} id="pixel" className="scroll-mt-[77px] border-t border-white/15 py-20 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <motion.div {...reveal()} className="lg:col-span-4">
            <Eyebrow n={4}>Asistente virtual</Eyebrow>
            <SectionTitle lead="Pregúntale a" accent="Pixel" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-paper/65 md:text-base">
              Resuelve al instante las dudas más comunes: precios, tiempos, pagos, dominio, soporte y más. Escribe como
              te salga; te entiende aunque haya errores de ortografía.
            </p>
          </motion.div>
          <motion.div {...reveal(0.1)} className="min-w-0 lg:col-span-8">
            <PixelChat links={{ quote: QUOTE, whatsapp: WHATSAPP }} />
          </motion.div>
        </div>
      </section>

      {/* ───────── Cierre ───────── */}
      <section className="bg-gold text-ink">
        <motion.div
          {...reveal()}
          className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-16 md:px-10 md:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-14"
        >
          <div>
            <h2 className="max-w-3xl text-[clamp(36px,5vw,72px)] leading-[0.95] font-medium tracking-[-0.035em]">
              ¿Tienes una idea? <span className="font-display font-normal italic">Hagámosla realidad.</span>
            </h2>
            <p className="mt-5 font-display text-2xl italic">— Emmanuel Pineda</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={QUOTE}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-black"
            >
              Cotizar mi proyecto <FiArrowUpRight aria-hidden="true" />
            </Link>
            <a
              href={WHATSAPP}
              {...external}
              className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3.5 text-sm font-medium transition hover:border-ink"
            >
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default WebDevelopment;