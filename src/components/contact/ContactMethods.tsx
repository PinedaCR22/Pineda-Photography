import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";

// Formas directas de contacto (columna izquierda de /contact)

const methods = [
  { label: "WhatsApp", value: "(+506) 8504-2171", href: "https://wa.me/50685042171", Icon: FaWhatsapp },
  { label: "Correo", value: "emmapr2233@gmail.com", href: "mailto:emmapr2233@gmail.com", Icon: FiMail },
  {
    label: "Instagram",
    value: "@pineda_photography_cr",
    href: "https://www.instagram.com/pineda_photography_cr",
    Icon: FaInstagram,
  },
  { label: "Facebook", value: "Pineda Photography", href: "https://www.facebook.com/share/14zJZTcE3H/", Icon: FaFacebookF },
];

const ContactMethods = () => (
  <div>
    <ul className="border-t border-line">
      {methods.map(({ label, value, href, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label} className="border-b border-line">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 py-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <Icon aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] tracking-[0.2em] text-muted uppercase">{label}</span>
                <span className="block truncate text-base font-medium md:text-lg">{value}</span>
              </span>
              <FiArrowUpRight
                aria-hidden="true"
                className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
              />
            </a>
          </li>
        );
      })}
    </ul>
    <p className="mt-6 flex items-center gap-2 text-sm text-muted">
      <FiMapPin aria-hidden="true" /> Guanacaste, Costa Rica
    </p>
  </div>
);

export default ContactMethods;