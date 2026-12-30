// =====================================================================
// DESARROLLO WEB
// Todo el contenido de /desarrollo-web vive aquí.
//
// - heroImage: foto de fondo de la portada (opcional; si queda "", el fondo es oscuro liso).
// - screenDemos: los 3 negocios de ejemplo de la pantalla de la portada
//     (computadora = cafetería, tableta = boutique, teléfono = fotografía).
// - offers: lo que ofrecemos (páginas web, tiendas en línea, sistemas).
//     images: fotos de las animaciones (6 para la página web, 5 productos para la tienda).
// - included: lo que viene en todos los proyectos.
// - projects: proyectos realizados.
//     device: en qué aparato se muestra ("phone", "tablet" o "laptop")
//     image: captura con la forma de ese aparato (teléfono vertical, tableta vertical, laptop horizontal).
//
// FOTOS: pega solo la URL entre las comillas. Si dejas "", se usa una portada de Servicios
// mientras tanto, para que nunca se vea vacío.
// - steps: cómo trabajamos.
// - Las preguntas frecuentes ahora las contesta Pixel: ver src/data/pixel.ts
// =====================================================================

// Foto de fondo de la primera sección. Pega solo la URL. Se oscurece automáticamente
// para que el texto se lea bien; funciona mejor una foto horizontal y no muy cargada.
export const heroImage = "public/images/Retrato corporativo en traje negro.png";

export const screenDemos = {
  desktop: {
    brand: "Café La Plaza",
    url: "www.cafelaplaza.cr",
    hero: "https://i.ibb.co/chXyJ7ry/Gemini-Generated-Image-d487a03f1b4ec5d1.webp", // foto grande (horizontal)
    items: ["https://i.ibb.co/m5YBH3jz/Gemini-Generated-Image-7783a57de5aaf82d.webp", "https://i.ibb.co/pq9xTPy/Gemini-Generated-Image-0ae1bf3e118a9013.webp", "https://i.ibb.co/1f0dg4qf/Gemini-Generated-Image-f05d8b5e8948ec70.webp"], // 3 productos del menú
  },
  tablet: {
    brand: "Boutique Marea",
    url: "www.boutiquemarea.cr",
    hero: "", // foto del banner (horizontal)
    products: ["", "", "", "", "", ""], // 6 prendas (verticales)
  },
  phone: {
    brand: "Pineda Photography",
    hero: "", // foto principal (vertical)
    gallery: ["", "", "", ""], // 4 fotos de la galería
  },
};

export type Offer = {
  icon: "web" | "system" | "store"; // el ícono que se muestra
  title: string;
  description: string;
  examples: string[];
  images: string[]; // fotos de la animación ("" = portada de Servicios mientras tanto)
};

export const offers: Offer[] = [
  {
    icon: "web",
    title: "Páginas web",
    description:
      "Tu negocio presentado de forma clara y atractiva: quiénes son, qué ofrecen y cómo contactarlos, al alcance de cualquiera que los busque.",
    examples: ["Sitio informativo de tu negocio", "Portafolio o catálogo", "Página para una promoción o evento"],
    images: ["", "", "", "", "", ""], // 1 grande + 5 de la galería
  },
  {
    icon: "store",
    title: "Tiendas en línea",
    description:
      "Publica tus productos y véndelos por internet. Tus clientes eligen, pagan en línea y el dinero llega directo a tu cuenta.",
    examples: [
      "Catálogo de productos con fotos y precios",
      "Pagos en línea con tarjeta",
      "Ideal para boutiques, zapaterías y emprendimientos",
    ],
    images: ["", "", "", "", ""], // 5 productos
  },
  {
    icon: "system",
    title: "Sistemas administrativos",
    description:
      "Una herramienta hecha a la medida para manejar el día a día de tu negocio desde cualquier lugar, sin hojas sueltas ni cuadernos.",
    examples: ["Control de inventario", "Reservas y citas", "Registro de clientes, ventas y reportes"],
    images: [],
  },
];

export const included: { title: string; description: string }[] = [
  { title: "Diseño a la medida", description: "Pensado para tu marca, no una plantilla genérica." },
  { title: "Se adapta a todo", description: "Se ve bien en computadora, tableta y teléfono." },
  { title: "Visible en Google", description: "Optimizado para que te encuentren en los buscadores." },
  { title: "Dominio y hosting", description: "Incluidos en el precio que acordamos, sin cobros sorpresa." },
  { title: "Soporte", description: "Te acompañamos después de la entrega." },
];

export type WebProject = {
  type: string; // "Página web", "Sistema administrativo" o "Tienda en línea"
  title: string;
  description: string;
  device: "phone" | "tablet" | "laptop"; // en qué aparato se muestra
  image: string; // captura con la forma de ese aparato
  url: string | null;
};

export const projects: WebProject[] = [
  {
    type: "Página web",
    title: "Centro Agrícola Cantonal de Puntarenas",
    description: "Sitio informativo para dar a conocer la institución, sus servicios y sus canales de contacto.",
    device: "laptop",
    image: "",
    url: null,
  },
  {
    type: "Sistema administrativo",
    title: "Restaurante flotante de Manzanillo",
    description: "Sistema para administrar la operación diaria del restaurante desde cualquier dispositivo.",
    device: "tablet",
    image: "",
    url: null,
  },
  {
    type: "Tienda en línea",
    title: "Boutique en línea",
    description: "Tienda donde los clientes eligen sus productos y pagan con tarjeta desde la misma página.",
    device: "phone",
    image: "",
    url: null,
  },
];

export const steps: { title: string; description: string }[] = [
  {
    title: "Reunión",
    description: "Conversamos sobre tu negocio y definimos juntos lo que necesitas: los requerimientos del proyecto.",
  },
  {
    title: "Diseño",
    description: "Creamos un prototipo de cómo se verá tu sitio. Lo revisas y lo ajustamos hasta que lo apruebes.",
  },
  {
    title: "Desarrollo",
    description: "Con tu visto bueno, construimos el sitio o sistema y lo dejamos funcionando en internet.",
  },
  {
    title: "Entrega y soporte",
    description:
      "Te entregamos todo listo, con dominio, hosting y posicionamiento en buscadores, y te acompañamos después.",
  },
];