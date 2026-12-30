import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

// Datos de contacto del footer: si cambian, edítalos solo aquí
const contact = {
  email: "emmapr2233@gmail.com",
  phoneDisplay: "(+506) 8504-2171",
  phoneHref: "tel:+50685042171",
  whatsapp: "https://wa.me/50685042171",
  instagram: "https://www.instagram.com/pineda_photography_cr",
  facebook: "https://www.facebook.com/share/14zJZTcE3H/",
};

const links = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/services" },
  { label: "Producciones", to: "/productions" },
  { label: "Desarrollo web", to: "/desarrollo-web" },
  { label: "Contacto", to: "/contact" },
];

const socialLinks = [
  { label: "Instagram", href: contact.instagram, Icon: FaInstagram },
  { label: "Facebook", href: contact.facebook, Icon: FaFacebookF },
  { label: "WhatsApp", href: contact.whatsapp, Icon: FaWhatsapp },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper font-body text-ink">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Fila principal: logo, menú y redes */}
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="flex items-center gap-3.5">
            <img src="/favicon.ico" alt="" width={48} height={48} className="h-12 w-12 shrink-0" />
            <span>
              <span className="block font-display text-2xl whitespace-nowrap italic">Pineda Photography</span>
              <span className="mt-1 block text-sm text-muted">Fotografiando momentos</span>
            </span>
          </Link>

          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
              {links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-opacity hover:opacity-60">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-ink"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Fila inferior: contacto y derechos */}
        <div className="flex flex-col gap-2 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Pineda Photography · Guanacaste, Costa Rica</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="hover:text-ink">
              {contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;