// =====================================================================
// DESARROLLO WEB
// Todo el contenido de /desarrollo-web vive aquí.
//
// - heroImage: foto de fondo de la portada (opcional; si queda "", el fondo es oscuro liso).
// - screenDemos: los 3 negocios de ejemplo de la pantalla de la portada
//     (computadora = cafetería, tableta = boutique, teléfono = fotografía).
// - offers: lo que ofrecemos (páginas web, tiendas en línea, sistemas).
//     items: nombre y precio de los 5 productos de la tienda.
//     images: fotos de las animaciones (6 para la página web, 5 productos para la tienda,
//             3 fotos tipo pasaporte del equipo para el sistema).
//     price: precio "desde" que se muestra debajo de los puntos.
// - included: lo que viene en todos los proyectos.
// - projects: proyectos realizados.
//     device: en qué aparato se muestra ("phone", "tablet" o "laptop")
//     features: lo que hace el proyecto, en puntos cortos.
//     tags: etiquetas cortas que aparecen flotando junto al aparato.
//     image: captura con la forma de ese aparato (teléfono vertical, tableta vertical, laptop horizontal).
//     url: dirección del sitio publicado. Activa "Explorar el sitio en vivo" (null = solo la captura).
//     behind: hasta 3 fotos del detrás del proyecto (reuniones, visitas...).
//
// FOTOS: pega solo la URL entre las comillas. Si dejas "", se usa una portada de Servicios
// mientras tanto, para que nunca se vea vacío.
// - steps: cómo trabajamos.
// - Las preguntas frecuentes ahora las contesta Pixel: ver src/data/pixel.ts
// =====================================================================

// Foto de fondo de la primera sección. Pega solo la URL. Se oscurece automáticamente
// para que el texto se lea bien; funciona mejor una foto horizontal y no muy cargada.
export const heroImage = "https://i.ibb.co/7JY8c2Vb/Retrato-corporativo-en-traje-negro.webp";

export const screenDemos = {
  desktop: {
    brand: "Café La Plaza",
    url: "www.cafelaplaza.cr",
    hero: "https://i.ibb.co/chXyJ7ry/Gemini-Generated-Image-d487a03f1b4ec5d1.webp", // foto grande (horizontal)
    items: [
      "https://i.ibb.co/m5YBH3jz/Gemini-Generated-Image-7783a57de5aaf82d.webp",
      "https://i.ibb.co/pq9xTPy/Gemini-Generated-Image-0ae1bf3e118a9013.webp",
      "https://i.ibb.co/1f0dg4qf/Gemini-Generated-Image-f05d8b5e8948ec70.webp",
    ], // 3 productos del menú
  },
  tablet: {
    brand: "Boutique Marea",
    url: "www.boutiquemarea.cr",
    hero: "https://i.ibb.co/XZMCpXMv/1000749959.webp", // foto del banner (horizontal)
    // 6 prendas: foto (vertical), nombre y precio
    products: [
      { image: "https://i.ibb.co/whtfgktg/1001559278.webp", name: "Bikini café", price: "₡24 000" },
      { image: "https://i.ibb.co/7N6tf6NW/IMG-20240811-182157-202.webp", name: "Top flor blanca", price: "₡22 000" },
      { image: "https://i.ibb.co/prKS32mn/1000780525.webp", name: "Enterizo con flor", price: "₡32 000" },
      { image: "https://i.ibb.co/p6V527cc/1001559268.webp", name: "Bikini coral", price: "₡24 000" },
      { image: "https://i.ibb.co/Y7vrVFpP/Xime33.webp", name: "Traje de baño", price: "₡26 000" },
      { image: "https://i.ibb.co/nqpTnpkM/1000780485.webp", name: "Enterizo verde agua", price: "₡30 000" },
    ],
  },
  phone: {
    brand: "Pineda Photography",
    hero: "https://i.ibb.co/YB2Kz2D5/Naza18.webp", // foto principal (vertical)
    gallery: ["https://i.ibb.co/pv1Bt0ZF/1001943630.webp", "https://i.ibb.co/01q8LY0/1001796248.webp", "https://i.ibb.co/7NbRDtVL/FB-IMG-1795991700281.webp", "https://i.ibb.co/Y4NkyDXc/pixelup-1752079559198.webp"], // 4 fotos de la galería
  },
};

export type Offer = {
  icon: "web" | "system" | "store"; // el ícono que se muestra
  title: string;
  description: string;
  examples: string[];
  images: string[]; // fotos de la animación ("" = portada de Servicios mientras tanto)
  price?: string; // precio "desde", ej: "₡250 000". Si lo borras, no se muestra
  items?: { name: string; price: string }[]; // solo tienda: nombre y precio de cada producto (mismo orden que images)
};

export const offers: Offer[] = [
  {
    icon: "web",
    title: "Páginas web",
    description:
      "Tu negocio presentado de forma clara y atractiva: quiénes son, qué ofrecen y cómo contactarlos, al alcance de cualquiera que los busque.",
    examples: ["Sitio informativo de tu negocio", "Portafolio o catálogo", "Página para una promoción o evento"],
    images: [
      "/images/OCEANO.jpg",
      "https://i.ibb.co/svTrJP4X/image00020.webp",
      "https://i.ibb.co/5X94yRxw/GUANACASTE.webp",
      "https://i.ibb.co/VYZBncf8/1000887235.webp",
      "https://i.ibb.co/9mTRTKr3/1001270760-1.webp",
      "https://i.ibb.co/NdRdVQ6c/IMG-9687.webp",
    ], // 1 grande + 5 de la galería
    price: "₡100 000",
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
    images: [
      "https://i.ibb.co/prKS32mn/1000780525.webp",
      "https://i.ibb.co/whtfgktg/1001559278.webp",
      "https://i.ibb.co/7N6tf6NW/IMG-20240811-182157-202.webp",
      "https://i.ibb.co/p6V527cc/1001559268.webp",
      "https://i.ibb.co/nqpTnpkM/1000780485.webp",
    ], // 5 productos
    price: "₡350 000",
    items: [
      { name: "Enterizo con flor", price: "₡32 000" },
      { name: "Bikini café", price: "₡24 000" },
      { name: "Top flor blanca", price: "₡22 000" },
      { name: "Bikini coral", price: "₡24 000" },
      { name: "Enterizo verde agua", price: "₡30 000" },
    ],
  },
  {
    icon: "system",
    title: "Sistemas administrativos",
    description:
      "Una herramienta hecha a la medida para manejar el día a día de tu negocio desde cualquier lugar, sin hojas sueltas ni cuadernos.",
    examples: ["Control de inventario", "Reservas y citas", "Registro de clientes, ventas y reportes"],
    images: [
      "https://i.ibb.co/QvyLfLQd/Gemini-Generated-Image-96b3d6ede083bd46.webp",
      "https://i.ibb.co/FqBj84gQ/Gemini-Generated-Image-b72ffdc547db954d.webp",
      "https://i.ibb.co/DHK695Zw/Gemini-Generated-Image-b9f48b3bafaa4529.webp",
    ], // 3 fotos tipo pasaporte del equipo (verticales)
    price: "₡800 000",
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
  type: string; // qué tipo de proyecto es (se muestra arriba del nombre)
  title: string;
  features: string[]; // lo que hace, en puntos cortos (una línea cada uno)
  tags?: string[]; // 2 o 3 etiquetas muy cortas que "flotan" junto al aparato
  device: "phone" | "tablet" | "laptop"; // en qué aparato se muestra
  image: string; // captura con la forma de ese aparato
  url: string | null; // dirección del sitio publicado (null = solo la captura)
  behind?: string[]; // hasta 3 fotos del detrás del proyecto
};

export const projects: WebProject[] = [
  {
    type: "Sistema de información",
    title: "Centro Agrícola Cantonal de Puntarenas",
    features: [
      "Página informativa con todos los servicios del Centro Agrícola",
      "Gestión de afiliados",
      "Registro de inscritos en pago por servicios ambientales",
      "Control de ganadería y de créditos",
      "Panel para que el personal edite la página informativa",
    ],
    tags: ["Gestión de afiliados", "Módulo de créditos", "Panel administrativo"],
    device: "laptop",
    image: "https://i.ibb.co/ks3cLmvX/Captura-de-pantalla-2026-12-30-153703.webp",
    url: null,
    behind: ["", "", ""], // fotos del detrás del proyecto
  },
  {
    type: "Sistema de información y reservas",
    title: "Restaurante flotante de Manzanillo",
    features: [
      "Página informativa con el menú y la historia del restaurante",
      "Reservación de mesas en línea",
      "Reservación de la panga del muelle al restaurante",
      "Panel para que el personal actualice menú, precios e información por su cuenta",
    ],
    tags: ["Reservar mesa", "Reservar panga", "Menú editable"],
    device: "tablet",
    image: "https://i.ibb.co/5WCPg79W/Captura-de-pantalla-2026-12-30-154019.webp",
    url: null,
    behind: ["", "", ""], // fotos del detrás del proyecto
  },
  {
    type: "Tienda en línea",
    title: "Xirena Design",
    features: [
      "Catálogo con todos los productos de la boutique",
      "Carrito de compras y lista de deseos",
      "Pago en línea con tarjeta mediante una pasarela segura",
    ],
    tags: ["Carrito de compras", "Lista de deseos", "Pago aprobado"],
    device: "phone",
    image: "https://i.ibb.co/FbG88718/Captura-de-pantalla-2026-12-30-153900.webp",
    url: null,
    behind: ["", "", ""], // fotos del detrás del proyecto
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
      "Te entregamos todo listo, con dominio, hosting y posicionamiento en buscadores, te acompañamos después para mantenimientos de ser necesarios.",
  },
];