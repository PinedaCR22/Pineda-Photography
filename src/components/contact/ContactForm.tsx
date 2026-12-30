import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "motion/react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiX } from "react-icons/fi";
import { Calendar } from "./Calendar";
import { getService, serviceCategories } from "../../data/services";

// Formulario de reserva en 3 pasos: servicio → fecha → datos.
// Se envía por EmailJS (claves en el archivo .env) y, como alternativa,
// arma el mismo mensaje para mandarlo por WhatsApp.
// Si se llega desde un servicio (/contact?servicio=boda), ese servicio ya viene marcado.
// Desde Desarrollo web se llega con /contact?servicio=desarrollo-web: ahí no se pide fecha,
// porque el proyecto empieza con una reunión que se coordina después.

const WHATSAPP_NUMBER = "50685042171";
const WEB = "Desarrollo web";
const WEB_DATE = "Por coordinar (reunión inicial)";
// Nombre: solo letras (con tildes y ñ), espacios, apóstrofo y guion. Ej.: María José O'Neil
const nameRegex = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ' -]+$/;
// Teléfono: acepta números extranjeros. Solo dígitos, espacios, guiones, paréntesis y un "+" al inicio.
const phoneCharsRegex = /^\+?[\d\s()-]+$/;
const digitsOf = (v: string) => v.replace(/\D/g, "");
// Enlace de WhatsApp: si son 8 dígitos sin código de país, se asume Costa Rica (506)
const whatsappLink = (v: string) => {
  const d = digitsOf(v);
  return `https://wa.me/${d.length === 8 && !v.trim().startsWith("+") ? `506${d}` : d}`;
};

type Errors = Partial<Record<"service" | "date" | "name" | "phone" | "send", string>>;
type Values = { service: string; date: Date | null; name: string; phone: string };

const getErrors = ({ service, date, name, phone }: Values): Errors => {
  const e: Errors = {};
  if (!service) e.service = "Elige el tipo de servicio.";
  if (!date && service !== WEB) e.date = "Elige la fecha en el calendario.";

  const n = name.trim();
  if (!n) e.name = "Escribe tu nombre.";
  else if (!nameRegex.test(n)) e.name = "El nombre solo puede llevar letras.";
  else if (n.replace(/[^A-Za-zÁÉÍÓÚÜáéíóúüÑñ]/g, "").length < 2) e.name = "Escribe tu nombre completo.";

  const p = phone.trim();
  const digits = digitsOf(p).length;
  if (!p) e.phone = "Escribe tu número.";
  else if (!phoneCharsRegex.test(p)) e.phone = "El número solo puede llevar dígitos (y + al inicio).";
  else if (digits < 7 || digits > 15) e.phone = "Revisa el número: debe tener entre 7 y 15 dígitos.";
  return e;
};

const Step = ({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) => (
  <fieldset className="border-t border-line pt-6 first:border-t-0 first:pt-0">
    <legend className="contents">
      <span className="mb-5 flex items-baseline gap-3">
        <span className="font-display text-2xl text-muted italic">{n}</span>
        <span className="text-lg font-medium md:text-xl">{title}</span>
        {hint && <span className="text-sm text-muted">{hint}</span>}
      </span>
    </legend>
    {children}
  </fieldset>
);

const FieldError = ({ children }: { children?: string }) =>
  children ? <p className="mt-2 text-sm text-red-700">{children}</p> : null;

const inputClass = (error?: string) =>
  `w-full rounded-xl border bg-paper/60 px-4 py-3.5 text-base outline-none transition placeholder:text-muted/70 focus:border-ink focus:bg-white ${
    error ? "border-red-700" : "border-line"
  }`;

const ContactForm = () => {
  const [params] = useSearchParams();
  const servicioParam = params.get("servicio") ?? undefined;
  const fromService = getService(servicioParam);
  const preselected = servicioParam === "desarrollo-web" ? WEB : (fromService?.name ?? "");

  // Opciones de servicio: las 4 categorías + video. Si vienen de un servicio, ese va primero.
  const options = [
    ...(fromService ? [fromService.name] : []),
    ...serviceCategories.map((c) => c.name),
    "Producción de video",
    WEB,
    "Otro",
  ];

  const [service, setService] = useState<string>(preselected);
  const [date, setDate] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const dateText = date ? format(date, "EEEE d 'de' MMMM 'de' yyyy", { locale: es }) : "";
  const isWeb = service === WEB;
  const dateTextCap = isWeb ? WEB_DATE : dateText.charAt(0).toUpperCase() + dateText.slice(1);

  // Valida todo y muestra los errores (al enviar)
  const validate = (): boolean => {
    const e = getErrors({ service, date, name, phone });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Mientras escriben: si un campo ya mostraba error, se vuelve a revisar al momento
  const recheck = (field: keyof Errors, next: Partial<Values>) => {
    if (!errors[field]) return;
    const e = getErrors({ service, date, name, phone, ...next });
    setErrors((prev) => ({ ...prev, [field]: e[field] }));
  };

  // Mensaje para WhatsApp
  const fullMessage = () =>
    [`Servicio: ${service}`, `Fecha: ${dateTextCap}`, message.trim() && `\n${message.trim()}`]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
        {
          // Estos nombres son los que usa la plantilla de EmailJS: {{from_name}}, {{phone}}, etc.
          to_email: "emmapr2233@gmail.com",
          from_name: name.trim(),
          phone: phone.trim(),
          whatsapp_link: whatsappLink(phone),
          service,
          date: dateTextCap,
          message: message.trim() || "Sin mensaje adicional.",
        },
        { publicKey: import.meta.env.VITE_EMAILJS_USER_ID as string },
      )
      .then(() => {
        setSent(true);
        setService(preselected);
        setDate(null);
        setName("");
        setPhone("");
        setMessage("");
        setErrors({});
      })
      .catch((err: unknown) => {
        console.error("EmailJS:", err);
        setErrors({ send: "No se pudo enviar. Intenta de nuevo o mándalo por WhatsApp." });
      })
      .finally(() => setSending(false));
  };

  const sendByWhatsapp = () => {
    if (!validate()) return;
    const text = `¡Hola! Soy ${name.trim()} (${phone.trim()}).\n${fullMessage()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <>
      <form noValidate onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Servicio */}
        <Step n="01" title="¿Qué necesitas?">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tipo de servicio">
            {options.map((o) => {
              const selected = service === o;
              return (
                <button
                  key={o}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setService(o);
                    setErrors((e) => ({ ...e, service: undefined, date: o === WEB ? undefined : e.date }));
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-sm transition ${
                    selected ? "border-ink bg-ink text-paper" : "border-line hover:border-ink/50"
                  }`}
                >
                  {selected && <FiCheck aria-hidden="true" />}
                  {o}
                </button>
              );
            })}
          </div>
          <FieldError>{errors.service}</FieldError>
        </Step>

        {/* 2. Fecha */}
        <Step n="02" title="¿Para cuándo?">
          {isWeb ? (
            <p className="rounded-xl bg-paper px-5 py-4 text-[15px] leading-relaxed text-ink/80">
              Para proyectos web no hace falta elegir fecha: te contactamos para coordinar una reunión y conocer lo que
              necesitas.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-[1fr_200px] md:items-start">
              <Calendar
                selectedDate={date}
                onChange={(d) => {
                  setDate(d);
                  setErrors((e) => ({ ...e, date: undefined }));
                }}
              />
              <div className="space-y-4">
                <div className="rounded-xl bg-paper px-4 py-4">
                  <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Fecha elegida</p>
                  <p className="mt-1 text-base font-medium first-letter:uppercase">
                    {dateText || <span className="font-normal text-muted">Ninguna todavía</span>}
                  </p>
                </div>
              </div>
            </div>
          )}
          <FieldError>{errors.date}</FieldError>
        </Step>

        {/* 3. Datos */}
        <Step n="03" title="Tus datos">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-2 block text-sm text-muted">
                Nombre
              </label>
              <input
                id="cf-name"
                autoComplete="name"
                value={name}
                maxLength={60}
                aria-invalid={!!errors.name}
                onChange={(e) => {
                  setName(e.target.value);
                  recheck("name", { name: e.target.value });
                }}
                placeholder="Tu nombre completo"
                className={inputClass(errors.name)}
              />
              <FieldError>{errors.name}</FieldError>
            </div>
            <div>
              <label htmlFor="cf-phone" className="mb-2 block text-sm text-muted">
                Teléfono / WhatsApp
              </label>
              <input
                id="cf-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                maxLength={20}
                aria-invalid={!!errors.phone}
                onChange={(e) => {
                  // Solo deja escribir dígitos, espacios, guiones, paréntesis y "+"
                  const v = e.target.value.replace(/[^\d\s()+-]/g, "");
                  setPhone(v);
                  recheck("phone", { phone: v });
                }}
                placeholder="8888 8888"
                className={inputClass(errors.phone)}
              />
              {errors.phone ? (
                <FieldError>{errors.phone}</FieldError>
              ) : (
                <p className="mt-2 text-xs text-muted">Si no es de Costa Rica, incluye el código de país (ej. +1).</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cf-message" className="mb-2 block text-sm text-muted">
                Cuéntame un poco más <span className="text-muted/70">(opcional)</span>
              </label>
              <textarea
                id="cf-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Lugar, cantidad de personas, idea que tienes en mente…"
                className={`${inputClass()} resize-y`}
              />
            </div>
          </div>
        </Step>

        {/* Enviar */}
        <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-medium text-paper transition hover:bg-black disabled:opacity-60"
          >
            {sending ? (
              <>
                <motion.span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-2 border-paper/30 border-t-paper"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, ease: "linear", duration: 0.9 }}
                />
                Enviando…
              </>
            ) : (
              "Enviar solicitud"
            )}
          </button>
          <button
            type="button"
            onClick={sendByWhatsapp}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 px-8 py-4 font-medium transition hover:border-ink"
          >
            <FaWhatsapp aria-hidden="true" /> Enviar por WhatsApp
          </button>
        </div>
        <FieldError>{errors.send}</FieldError>
      </form>

      {/* Mensaje de éxito */}
      <AnimatePresence>
        {sent && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSent(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="sent-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-paper p-8 text-center md:p-10"
            >
              <button
                type="button"
                onClick={() => setSent(false)}
                aria-label="Cerrar"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-line hover:text-ink"
              >
                <FiX aria-hidden="true" />
              </button>
              <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-xl text-paper">
                <FiCheck aria-hidden="true" />
              </span>
              <h3 id="sent-title" className="text-3xl font-medium tracking-[-0.02em]">
                ¡Solicitud <span className="font-display font-normal italic">enviada!</span>
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                Gracias por escribir. Te contactaré pronto para confirmar disponibilidad y detalles.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 rounded-full bg-ink px-8 py-3.5 font-medium text-paper transition hover:bg-black"
              >
                Listo
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactForm;