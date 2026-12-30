import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight, FiSend, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { answers, pixel, type PixelAction, type PixelAnswer } from "../data/pixel";
import { ask } from "../lib/pixel";

// =====================================================================
// PIXEL: asistente virtual de /desarrollo-web
//   <PixelAvatar />   la camarita
//   <PixelChat />     la ventana de chat (sección "Pregúntale a Pixel")
//   <PixelLauncher /> la camarita flotante que saluda al entrar
// Las respuestas se editan en src/data/pixel.ts
// =====================================================================

export type PixelLinks = { quote: string; whatsapp: string };

// ── La camarita ──────────────────────────────────────────
export const PixelAvatar = ({ size = 40, flash = false }: { size?: number; flash?: boolean }) => (
  <span className="relative inline-flex shrink-0" style={{ width: size, height: size }} aria-hidden="true">
    <svg viewBox="0 0 48 48" width={size} height={size}>
      <rect x="4" y="13" width="40" height="29" rx="8" fill="#ffc24b" />
      <rect x="16" y="7" width="16" height="9" rx="3" fill="#ffc24b" />
      <rect x="9" y="17" width="6" height="3.5" rx="1.5" fill="#161616" opacity=".75" />
      <circle cx="24" cy="28" r="10" fill="#161616" />
      <circle cx="24" cy="28" r="6.2" fill="none" stroke="#ffc24b" strokeWidth="1.6" opacity=".55" />
      <circle cx="21.5" cy="25.5" r="2.2" fill="#f6f4f0" />
    </svg>
    {/* Destello del flash */}
    {flash && (
      <motion.span
        className="absolute top-[18%] left-[22%] h-[30%] w-[30%] rounded-full bg-white"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 3.2, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 0.7, delay: 0.5, repeat: Infinity, repeatDelay: 5.3 }}
      />
    )}
  </span>
);

// ── Botones dentro de las respuestas ─────────────────────
const ActionButton = ({ action, links }: { action: PixelAction; links: PixelLinks }) => {
  const cls =
    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition md:text-sm";
  if (action === "quote")
    return (
      <Link to={links.quote} className={`${cls} border-gold bg-gold text-ink hover:brightness-110`}>
        Cotizar mi proyecto <FiArrowUpRight aria-hidden="true" />
      </Link>
    );
  if (action === "whatsapp")
    return (
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cls} border-white/25 hover:border-white/60`}
      >
        <FaWhatsapp aria-hidden="true" /> WhatsApp
      </a>
    );
  return (
    <a href="#proyectos" className={`${cls} border-white/25 hover:border-white/60`}>
      Ver proyectos
    </a>
  );
};

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  actions?: PixelAction[];
  options?: PixelAnswer[];
};

const byId = (id: string) => answers.find((a) => a.id === id);

// ── Ventana de chat ──────────────────────────────────────
export const PixelChat = ({ links }: { links: PixelLinks }) => {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: pixel.greeting }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [asked, setAsked] = useState<string[]>([]);
  const misses = useRef(0);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  // Baja la conversación (solo dentro de la ventana, no la página)
  useEffect(() => {
    const el = listRef.current;
    if (el && messages.length > 1) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const push = (m: Omit<Message, "id">) => setMessages((list) => [...list, { ...m, id: nextId.current++ }]);

  // Pixel "escribe" un momento antes de contestar
  const reply = (build: () => Omit<Message, "id">, delay: number) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      push(build());
    }, delay);
  };

  const answerWith = (a: PixelAnswer): Omit<Message, "id"> => {
    misses.current = 0;
    setAsked((list) => (list.includes(a.id) ? list : [...list, a.id]));
    return { from: "bot", text: a.answer, actions: a.actions };
  };

  const send = (text: string) => {
    const question = text.trim();
    if (!question || typing) return;
    push({ from: "user", text: question });
    setInput("");
    reply(
      () => {
        const r = ask(question);
        if (r.kind === "answer") return answerWith(r.answer);
        if (r.kind === "options") return { from: "bot", text: pixel.didYouMean, options: r.options };
        misses.current += 1;
        return misses.current >= 2
          ? { from: "bot", text: pixel.notUnderstoodAgain, actions: ["whatsapp"] }
          : { from: "bot", text: pixel.notUnderstood };
      },
      650 + Math.min(question.length * 10, 700),
    );
  };

  // Cuando tocan una pregunta sugerida, se contesta directo con esa respuesta
  const pick = (a: PixelAnswer) => {
    if (typing) return;
    push({ from: "user", text: a.question });
    reply(() => answerWith(a), 700);
  };

  const suggestions = pixel.suggestions
    .filter((id) => !asked.includes(id))
    .map(byId)
    .filter((a): a is PixelAnswer => Boolean(a))
    .slice(0, 4);

  return (
    <div id="pixel-chat" className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#1b1b1b]">
      {/* Encabezado */}
      <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3.5 md:px-5">
        <PixelAvatar size={42} />
        <div>
          <p className="font-display text-xl leading-none italic">{pixel.name}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-paper/55">
            <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" /> Asistente virtual · en línea
          </p>
        </div>
      </div>

      {/* Conversación */}
      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label={`Conversación con ${pixel.name}`}
        className="h-[400px] space-y-4 overflow-y-auto px-4 py-5 md:h-[440px] md:px-5"
      >
        {messages.map((m) =>
          m.from === "user" ? (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-gold px-4 py-2.5 text-[15px] text-ink"
            >
              {m.text}
            </motion.div>
          ) : (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex max-w-[92%] gap-2.5 md:max-w-[85%]"
            >
              <PixelAvatar size={28} />
              <div className="min-w-0">
                <div className="rounded-2xl rounded-tl-sm bg-white/[0.07] px-4 py-3 text-[15px] leading-relaxed whitespace-pre-line text-paper/90">
                  {m.text}
                </div>
                {m.options && (
                  <div className="mt-2 flex flex-col items-start gap-1.5">
                    {m.options.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => pick(o)}
                        className="rounded-full border border-gold/60 px-3.5 py-1.5 text-left text-sm text-gold transition hover:bg-gold hover:text-ink"
                      >
                        {o.question}
                      </button>
                    ))}
                  </div>
                )}
                {m.actions && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.actions.map((a) => (
                      <ActionButton key={a} action={a} links={links} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ),
        )}

        {/* "Escribiendo..." */}
        {typing && (
          <div className="flex items-center gap-2.5" aria-label={`${pixel.name} está escribiendo`}>
            <PixelAvatar size={28} />
            <span className="flex gap-1 rounded-2xl rounded-tl-sm bg-white/[0.07] px-4 py-3.5">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-paper/60"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                />
              ))}
            </span>
          </div>
        )}
      </div>

      {/* Preguntas rápidas */}
      {suggestions.length > 0 && (
        <div className="flex gap-2 overflow-x-auto border-t border-white/15 px-4 py-3 [scrollbar-width:none] md:px-5">
          {suggestions.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => pick(a)}
              disabled={typing}
              className="shrink-0 rounded-full border border-white/20 px-3.5 py-1.5 text-xs whitespace-nowrap text-paper/80 transition hover:border-gold hover:text-gold disabled:opacity-50 md:text-sm"
            >
              {a.question}
            </button>
          ))}
        </div>
      )}

      {/* Escribir */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-white/15 p-3 md:p-4"
      >
        <input
          id="pixel-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={200}
          autoComplete="off"
          placeholder="Escribe tu pregunta…"
          aria-label={`Escribe tu pregunta para ${pixel.name}`}
          className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[16px] text-paper placeholder:text-paper/40 focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          aria-label="Enviar"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition hover:brightness-110 disabled:opacity-40"
        >
          <FiSend aria-hidden="true" />
        </button>
      </form>
    </div>
  );
};

// ── Camarita flotante que saluda al entrar ───────────────
const SEEN_KEY = "pixel-saludo";

// Mensajes que van cambiando arriba de la camarita
const TIPS = [
  "¡Pregúntale a Pixel! 👋",
  "Tu asistente virtual",
  "¿Dudas? Te respondo al instante",
  "¿Cuánto cuesta tu página?",
];

export const PixelLauncher = ({ hidden }: { hidden: boolean }) => {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setShow(true), 1200);
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* sin almacenamiento: saluda igual */
    }
    // El globo de saludo completo solo aparece la primera vez que la persona entra
    const t2 = seen ? 0 : window.setTimeout(() => setBubble(true), 2000);
    const t3 = seen ? 0 : window.setTimeout(() => setBubble(false), 12000);
    // Los mensajitos cambian cada 4 segundos
    const t4 = window.setInterval(() => setTip((n) => (n + 1) % TIPS.length), 4000);
    return () => {
      [t1, t2, t3].forEach((t) => window.clearTimeout(t));
      window.clearInterval(t4);
    };
  }, []);

  const open = () => {
    setBubble(false);
    document.getElementById("pixel-chat")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.getElementById("pixel-input")?.focus({ preventScroll: true }), 700);
  };

  return (
    <AnimatePresence>
      {show && !hidden && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="fixed right-4 bottom-4 z-40 flex items-end gap-3 font-body md:right-6 md:bottom-6"
        >
          {/* Saludo completo (primera visita) */}
          <AnimatePresence>
            {bubble && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="relative mb-2 max-w-[230px] rounded-2xl rounded-br-sm bg-paper py-3 pr-8 pl-4 text-sm leading-snug text-ink shadow-xl"
              >
                <button type="button" onClick={open} className="text-left">
                  ¡Hola! Soy <span className="font-display text-base italic">{pixel.name}</span>, tu asistente virtual.
                  ¿En qué te puedo ayudar?
                </button>
                <button
                  type="button"
                  onClick={() => setBubble(false)}
                  aria-label="Cerrar saludo"
                  className="absolute top-2 right-2 text-muted hover:text-ink"
                >
                  <FiX aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            {/* Mensajito que cambia, arriba de la camarita */}
            {!bubble && (
              <div className="pointer-events-none absolute right-0 bottom-full mb-3" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={tip}
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="relative block rounded-full bg-gold px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-ink shadow-lg md:text-sm"
                  >
                    {TIPS[tip]}
                    {/* Colita del globo apuntando a la camarita */}
                    <span className="absolute -bottom-1 right-6 h-2.5 w-2.5 rotate-45 bg-gold" />
                  </motion.span>
                </AnimatePresence>
              </div>
            )}

            {/* Ondas amarillas alrededor del botón */}
            {!reduce &&
              [0, 1].map((k) => (
                <motion.span
                  key={k}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-gold"
                  initial={{ scale: 1, opacity: 0.7 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity, delay: k, ease: "easeOut" }}
                />
              ))}

            <motion.button
              type="button"
              onClick={open}
              aria-label={`Pregúntale a ${pixel.name}, tu asistente virtual`}
              animate={reduce ? undefined : { rotate: [0, -12, 10, -6, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 4.2 }}
              whileHover={{ scale: 1.08 }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)]"
            >
              <PixelAvatar size={44} flash={!reduce} />
              {/* Punto verde de "en línea" */}
              <span className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink bg-[#28c840]" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};