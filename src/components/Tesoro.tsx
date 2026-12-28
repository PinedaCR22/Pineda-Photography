import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FaInstagram } from "react-icons/fa";
import { FiX } from "react-icons/fi";

// =====================================================================
// TESORO ESCONDIDO · DINÁMICA TEMPORAL (enero 2027)
// ---------------------------------------------------------------------
// Una tarjeta dorada en Servicios → Negocios. Al tocarla genera un código
// único y lo guarda en el navegador: si la persona vuelve, ve el MISMO código.
//
// - Se ve entre INICIO y FIN (hora de Costa Rica) y desaparece sola después.
// - Para verla antes (pruebas): /services?categoria=negocios&tesoro=prueba
// - Para apagarla ya: TESORO_ACTIVO = false
// - Para quitarla del todo: borra este archivo y la línea <TesoroCard /> en ServiceSelection.tsx
// =====================================================================
const TESORO_ACTIVO = true;
const INICIO = new Date("2026-12-27T00:00:00-06:00"); // visible desde ya; la promoción empieza el 4 de enero
const FIN = new Date("2027-01-11T23:59:59-06:00");

const INSTAGRAM_USER = "pineda_photography_cr";
const PREMIO = "una sesión de fotos en estudio o en exteriores, valorada en ₡35,000";
const STORAGE_KEY = "pineda-tesoro-2027";

// El código: PP27-XXXXX + 1 letra de verificación (6 caracteres en total).
// La última letra se calcula con una "llave" secreta: así un código inventado a mano
// casi nunca es válido. Para revisar uno: node verificar-codigo.mjs PP27-ABCDEF
const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0/O, 1/I/L para que no se confundan
const LLAVE = "pineda-2027";

const letraVerificacion = (cuerpo: string) => {
  let h = 0;
  for (const ch of LLAVE + cuerpo) h = (h * 31 + ch.charCodeAt(0)) % 1_000_003;
  return ALFABETO[h % ALFABETO.length];
};

const nuevoCodigo = () => {
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  const cuerpo = Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join("");
  return `PP27-${cuerpo}${letraVerificacion(cuerpo)}`;
};

type Hallazgo = { code: string; foundAt: string };

// localStorage puede fallar (modo privado de algunos navegadores): por eso el try/catch
const leer = (): Hallazgo | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Hallazgo) : null;
  } catch {
    return null;
  }
};
const guardar = (h: Hallazgo) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(h));
  } catch {
    /* si no se puede guardar, el código igual se muestra */
  }
};

/** ¿Se debe mostrar el tesoro ahora? */
const tesoroVisible = (params: URLSearchParams) => {
  if (!TESORO_ACTIVO) return false;
  if (params.get("tesoro") === "prueba") return true;
  const now = new Date();
  return now >= INICIO && now <= FIN;
};

const formatoFecha = (iso: string) => new Date(iso).toLocaleString("es-CR", { dateStyle: "long", timeStyle: "short" });

// ───────── Tarjeta dorada (va dentro de la cuadrícula de servicios) ─────────
export const TesoroCard = ({ index }: { index: number }) => {
  const [params] = useSearchParams();
  const [abierto, setAbierto] = useState(false);
  const [hallazgo, setHallazgo] = useState<Hallazgo | null>(null);
  const [repetido, setRepetido] = useState(false);

  const abrir = () => {
    const previo = leer();
    if (previo) {
      setHallazgo(previo);
      setRepetido(true);
    } else {
      const nuevo = { code: nuevoCodigo(), foundAt: new Date().toISOString() };
      guardar(nuevo);
      setHallazgo(nuevo);
      setRepetido(false);
    }
    setAbierto(true);
  };

  // Cerrar con la tecla Esc y no dejar que la página se mueva detrás
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [abierto]);

  if (!tesoroVisible(params)) return null;

  return (
    <li>
      <style>{`
        @keyframes tesoro-brillo { 0% { transform: translateX(-120%) skewX(-20deg) } 60%, 100% { transform: translateX(260%) skewX(-20deg) } }
        @keyframes tesoro-destello { 0%, 100% { opacity: 0; transform: scale(.4) rotate(0deg) } 50% { opacity: 1; transform: scale(1) rotate(90deg) } }
        @keyframes tesoro-flota { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
      `}</style>

      <button type="button" onClick={abrir} className="group block w-full text-left">
        {/* Recuadro dorado (mismo tamaño que las fotos de las otras tarjetas) */}
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7d774] via-[#e9b53b] to-[#b9801c] shadow-[0_0_40px_rgba(233,181,59,0.45)] transition-shadow duration-500 group-hover:shadow-[0_0_60px_rgba(233,181,59,0.75)]">
          {/* Franja de brillo que recorre la tarjeta */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent [animation:tesoro-brillo_3.2s_ease-in-out_infinite] motion-reduce:[animation:none]"
          />
          {/* Destellos tipo estrella */}
          {[
            ["12%", "18%", "0s", "text-2xl"],
            ["78%", "14%", "0.8s", "text-xl"],
            ["86%", "70%", "1.6s", "text-3xl"],
            ["18%", "76%", "2.2s", "text-xl"],
            ["50%", "10%", "1.2s", "text-base"],
          ].map(([left, top, delay, size], i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`absolute text-white ${size} [animation:tesoro-destello_2.4s_ease-in-out_infinite] motion-reduce:[animation:none]`}
              style={{ left, top, animationDelay: delay }}
            >
              ✦
            </span>
          ))}
          <span className="relative text-center text-[#3b2a05] [animation:tesoro-flota_3s_ease-in-out_infinite] motion-reduce:[animation:none]">
            <span className="block text-6xl" aria-hidden="true">
              ✦
            </span>
            <span className="mt-2 block font-display text-3xl italic md:text-4xl">Tesoro escondido</span>
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="text-xs text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-xl tracking-tight">¡Lo encontraste!</span>
          </div>
        </div>
        <p className="mt-2 ml-8 text-[15px] leading-relaxed text-ink/70">
          Tócalo para descubrir tu código y participar en la dinámica.
        </p>
      </button>

      {/* Ventana con el código */}
      {createPortal(
        <AnimatePresence>
          {abierto && hallazgo && (
            <motion.div
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-5 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAbierto(false)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tesoro-titulo"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md overflow-hidden rounded-3xl bg-paper text-center text-ink"
              >
                <button
                  type="button"
                  onClick={() => setAbierto(false)}
                  aria-label="Cerrar"
                  className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/10 text-ink transition hover:bg-black/20"
                >
                  <FiX aria-hidden="true" />
                </button>

                <div className="bg-gradient-to-br from-[#f7d774] via-[#e9b53b] to-[#b9801c] px-6 pt-10 pb-8 text-[#3b2a05]">
                  <span className="block text-5xl" aria-hidden="true">
                    ✦
                  </span>
                  <h2 id="tesoro-titulo" className="mt-3 text-3xl font-medium tracking-[-0.02em]">
                    {repetido ? (
                      <>
                        Ya encontraste <span className="font-display font-normal italic">el tesoro</span>
                      </>
                    ) : (
                      <>
                        ¡Felicidades! <span className="font-display font-normal italic">Encontraste el tesoro</span>
                      </>
                    )}
                  </h2>
                  <p className="mt-2 text-sm text-[#3b2a05]/80">
                    {repetido ? "Este es el código que se te asignó:" : "Este es tu código único:"}
                  </p>
                  <p className="mt-4 rounded-2xl bg-white/70 px-4 py-4 font-mono text-3xl font-semibold tracking-[0.15em] md:text-4xl">
                    {hallazgo.code}
                  </p>
                  <p className="mt-3 text-xs text-[#3b2a05]/75">Encontrado el {formatoFecha(hallazgo.foundAt)}</p>
                </div>

                <div className="px-6 py-7 text-left md:px-8">
                  <ol className="space-y-3 text-[15px] leading-relaxed text-ink/80">
                    <li>
                      <strong className="text-ink">1.</strong> Tómale <strong className="text-ink">captura</strong> a
                      esta pantalla.
                    </li>
                    <li>
                      <strong className="text-ink">2.</strong> Envíala por{" "}
                      <strong className="text-ink">mensaje privado</strong> a @{INSTAGRAM_USER} en Instagram para
                      confirmar tu participación.
                    </li>
                  </ol>
                  <p className="mt-5 rounded-xl bg-line/60 px-4 py-3 text-sm leading-relaxed text-ink/75">
                    Participas por {PREMIO}. Revisa nuestros servicios para ver qué sesión podrías elegir.
                  </p>
                  <a
                    href={`https://ig.me/m/${INSTAGRAM_USER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-black"
                  >
                    <FaInstagram aria-hidden="true" /> Enviar por Instagram
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </li>
  );
};