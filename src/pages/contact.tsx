import { motion } from "motion/react";
import ContactForm from "../components/contact/ContactForm";
import ContactMethods from "../components/contact/ContactMethods";

// Página de Contacto: título + (izquierda) contacto directo, (derecha) formulario de reserva.

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Contact = () => (
  <div className="bg-paper font-body text-ink">
    <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28 lg:px-14">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:gap-24">
        {/* Columna izquierda: título y contacto directo */}
        <div className="lg:sticky lg:top-[117px] lg:self-start">
          <motion.p {...fadeUp()} className="mb-5 text-xs tracking-[0.25em] text-muted uppercase">
            Contacto
          </motion.p>
          <motion.h1
            {...fadeUp(0.08)}
            className="text-[clamp(44px,6vw,88px)] leading-[0.92] font-medium tracking-[-0.04em]"
          >
            Hablemos de <span className="font-display font-normal italic">tu fecha.</span>
          </motion.h1>
          <motion.p {...fadeUp(0.16)} className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Cuéntame qué tienes en mente y te respondo con disponibilidad y precios. Si prefieres, escríbeme
            directamente.
          </motion.p>
          <motion.div {...fadeUp(0.24)} className="mt-10">
            <ContactMethods />
          </motion.div>
        </div>

        {/* Columna derecha: formulario */}
        <motion.div
          {...fadeUp(0.2)}
          className="rounded-3xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)] sm:p-8 md:p-10"
        >
          <ContactForm />
        </motion.div>
      </div>
    </div>
  </div>
);

export default Contact;