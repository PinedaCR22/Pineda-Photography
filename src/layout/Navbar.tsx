import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

// Opciones del menú: para agregar o quitar una, edita solo esta lista.
// Contacto no está aquí porque el botón "Reservar" ya lleva a esa página.
const links = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/services" },
  { label: "Producciones", to: "/productions" },
  { label: "Desarrollo web", to: "/desarrollo-web" },
];

const contact = {
  instagram: "https://www.instagram.com/pineda_photography_cr",
  facebook: "https://www.facebook.com/share/14zJZTcE3H/",
  whatsapp: "https://wa.me/50685042171",
  phone: "(+506) 8504-2171",
  email: "emmapr2233@gmail.com",
};

const socialLinks = [
  { label: "Instagram", href: contact.instagram, Icon: FaInstagram },
  { label: "Facebook", href: contact.facebook, Icon: FaFacebookF },
  { label: "WhatsApp", href: contact.whatsapp, Icon: FaWhatsapp },
];

// Páginas que empiezan con una foto a pantalla completa: ahí el menú va
// transparente con letras blancas encima de la foto, igual que en Inicio.
const pagesWithPhoto = ["/", "/services", "/productions", "/desarrollo-web"];

// Estilo de los enlaces de escritorio: línea fina que aparece debajo.
// Usan el color "actual" para adaptarse a fondo claro u oscuro.
const linkBase =
  "relative py-1 text-[15px] transition-opacity hover:opacity-70 " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 10);
  const { pathname } = useLocation();
  const close = () => setMenuOpen(false);

  // Detecta si la página ya bajó: ahí el menú toma un fondo translúcido para leerse bien
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Estados visuales del menú:
  // - solid: al bajar o con el menú móvil abierto → fondo crema translúcido
  // - light: arriba del todo en páginas con foto → transparente con texto blanco
  const solid = scrolled || menuOpen;
  const light = !solid && pagesWithPhoto.includes(pathname);

  // Bloquea el scroll de la página mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Cierra el menú con la tecla Escape o al pasar a pantalla de escritorio
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      {/* fixed: el menú flota sobre la página y no empuja el contenido hacia abajo */}
      <header
        className={`fixed inset-x-0 top-0 z-50 font-body transition-colors duration-300 ${
          solid ? "border-b border-line bg-paper/85 text-ink backdrop-blur-md" : "bg-transparent"
        } ${light ? "bg-gradient-to-b from-black/40 to-transparent text-white" : "text-ink"}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 md:px-10 lg:px-14">
          {/* Logo: siempre lleva al inicio */}
          <Link
            to="/"
            onClick={close}
            className="flex items-center gap-2.5 font-display text-[1.6rem] leading-none whitespace-nowrap italic md:gap-3 md:text-[1.75rem]"
          >
            <img src="/favicon.ico" alt="" width={36} height={36} className="h-8 w-8 shrink-0 md:h-9 md:w-9" />
            Pineda Photography
          </Link>

          {/* Menú de escritorio */}
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {links.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `${linkBase} ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {/* Redes sociales: en computadora junto al botón; en celular van dentro del menú */}
            <ul className="hidden items-center gap-1 lg:flex">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[17px] transition-opacity hover:opacity-70"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>

            {/* Reservar: reemplaza a "Contacto" en el menú */}
            <NavLink
              to="/contact"
              onClick={close}
              className={({ isActive }) =>
                `hidden rounded-full border px-5 py-2.5 text-[15px] font-medium transition sm:inline-block ${
                  isActive
                    ? "border-current bg-transparent"
                    : light
                      ? "border-white bg-white text-ink hover:bg-white/85"
                      : "border-ink bg-ink text-paper hover:bg-ink/80"
                }`
              }
            >
              Reservar
            </NavLink>

            {/* Botón del menú móvil */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              className="flex h-11 w-11 items-center justify-center rounded-full text-2xl md:hidden"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa.
          Va fuera del <header>: el desenfoque (backdrop-blur) del header
          atraparía al menú y no lo dejaría cubrir la pantalla. */}
      {menuOpen && (
        <div
          id="menu-movil"
          className="fixed inset-x-0 top-[77px] bottom-0 z-50 flex flex-col gap-8 overflow-y-auto bg-paper px-5 pt-6 pb-10 font-body text-ink md:hidden"
        >
          <nav aria-label="Principal móvil">
            <ul className="flex flex-col border-t border-ink">
              {links.map((item, i) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={close}
                    className={({ isActive }) =>
                      `flex items-baseline gap-5 py-5 text-4xl tracking-tight ${isActive ? "text-ink" : "text-ink/70"}`
                    }
                  >
                    <span className="text-sm text-muted">0{i + 1}</span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Botón principal, justo después de las opciones */}
          <Link to="/contact" onClick={close} className="rounded-full bg-ink py-4 text-center font-medium text-paper">
            Reservar sesión
          </Link>

          {/* Contacto directo y redes */}
          <div className="flex flex-col gap-5 border-t border-line pt-6">
            <p className="text-xs tracking-[0.2em] text-muted uppercase">Contacto directo</p>
            <div className="flex flex-col gap-2 text-lg">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="w-fit">
                WhatsApp · {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="w-fit break-all">
                {contact.email}
              </a>
            </div>
            <ul className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;