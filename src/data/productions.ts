// =====================================================================
// PRODUCCIONES
// Todo el contenido de /productions vive aquí.
//
// - productionTypes: los tipos de producción profesional (filtros).
// - productions: los trabajos profesionales.
// - behindTheScenes: el contenido más personal (vlogs y detrás de cámara).
// - tiktok: tu usuario y los videos de TikTok que quieres mostrar.
//
// Para AGREGAR un trabajo: copia un bloque { ... } y cambia sus datos.
// "url" es el enlace al video (Instagram, YouTube...). Si no tiene, usa null.
// =====================================================================

export type ProductionType = { slug: string; name: string; description: string };

export type Production = {
  type: string; // slug del tipo (negocios, musica-y-cultura, destinos)
  title: string;
  description: string;
  image: string;
  url: string | null;
};

export const productionTypes: ProductionType[] = [
  {
    slug: "negocios",
    name: "Negocios y marcas",
    description:
      "Contenido publicitario para hoteles, empresas, certámenes y marcas personales: videos pensados para mostrar lo que ofreces y atraer a tu público.",
  },
  {
    slug: "musica-y-cultura",
    name: "Música y cultura",
    description:
      "Videos musicales y producciones propias que cuentan la música, las costumbres y las tradiciones de Guanacaste, con dirección, grabación y edición de principio a fin.",
  },
  {
    slug: "destinos",
    name: "Destinos",
    description:
      "Producciones que muestran un lugar como se vive: tomas con drone, recorridos y experiencias en Guanacaste y más allá.",
  },
];

export const productions: Production[] = [
  // ───────────── Negocios y marcas ─────────────
  {
    type: "negocios",
    title: "Presentación de candidatas al certamen de Miss Universe Guanacaste",
    description:
      "En febrero del 2025 fuimos parte del equipo de prensa para la presentación de candidatas al certamen de Miss Universe Guanacaste en el castillo de Lilo. Este contenido publicitario resume lo que fue esta experiencia.",
    image: "/images/producciones/PRESENTACIONMU.jpg",
    url: "https://www.instagram.com/reel/DF-2H3Wuiw1/",
  },
  {
    type: "negocios",
    title: "La historia de Rochita, interpretada por Elizabeth Cabalceta",
    description:
      "Un video promocional para Elizabeth, quien en ese entonces era candidata de las fiestas típicas nacionales 2025. Este trabajo combina la historia de una mujer luchadora con diferentes lugares de interés del cantón de Santa Cruz.",
    image: "/images/producciones/ELIZABETH.jpg",
    url: "https://www.instagram.com/reel/DDxOxp8poq5/",
  },
  {
    type: "negocios",
    title: "Contenido publicitario para Hotel Cañon de la Vieja Lodge",
    description:
      "Durante el invierno del año 2024 estuvimos a cargo de la grabación de algunas actividades y habitaciones que ofrece el Hotel Cañon de la Vieja Lodge, ubicado a 15 minutos de la ciudad de Liberia.",
    image: "/images/producciones/CANON.jpg",
    url: "https://www.instagram.com/reel/DFf3lopp85o/",
  },
  // ───────────── Música y cultura ─────────────
  {
    type: "musica-y-cultura",
    title: "Producción Legado Guanacasteco",
    description:
      "En julio del 2024, Guanacaste celebró su bicentenario de pertenecer a Costa Rica; por ello, realizamos este pequeño documental que destaca las costumbres y tradiciones de cada cantón de la provincia.",
    image: "/images/producciones/LEGADO.jpg",
    url: "https://www.instagram.com/reel/C9xrngEPC_A/",
  },
  {
    type: "musica-y-cultura",
    title: "Producción Santa Cruz/ Los Chocuacos",
    description:
      "Una de las canciones folklóricas más queridas en el cantón de Santa Cruz, con Nano Rosales como cantautor y un variado elenco de artistas locales, hemos realizado el video oficial para esta hermosa canción.",
    image: "/images/producciones/SANTA CRUZ.jpg",
    url: "https://www.instagram.com/reel/C1xKvApOJYO/",
  },
  {
    type: "musica-y-cultura",
    title: "Producción El secreto del Diriá",
    description:
      "Enfocada en promover el parque nacional Diriá, esta producción combina la música folklórica y una historia de amor, destacando la emotividad y la belleza de cada rincón de este enigmático lugar.",
    image: "/images/producciones/SECRETODIRIA.jpg",
    url: null,
  },
  // ───────────── Destinos ─────────────
  {
    type: "destinos",
    title: "Sobrevolando el Lago Atitlan, Guatemala",
    description:
      "En el verano de 2024 estuvimos de viaje por Guatemala, en este viaje realizamos varias tomas con drone desde los diferentes pueblos como Panajachel, San Pedro, San Juan y San Marcos.",
    image: "/images/producciones/ATITLAN.jpg",
    url: "https://www.instagram.com/reel/C9ijXhlv4ah/",
  },
  {
    type: "destinos",
    title: "Guanacaste, la tierra prometida",
    description:
      "Producción que destaca varios puntos de Guanacaste, desde sus playas, cultura y paisajes. Con la narración del retahilero Carlos Leiton, este trabajo fue emotivo ya que se realizó en fechas donde la provincia se vio afectada por inundaciones.",
    image: "/images/producciones/GUANACASTE.jpg",
    url: "https://www.instagram.com/reel/DCiFHKKpaCc/",
  },
  {
    type: "destinos",
    title: "Avistamiento de delfines con Samara Adventure",
    description:
      "En el 2024 ganamos un premio fotográfico el cual consistió en un tour de avistamiento de delfines con Samara Adventure. Acá les compartimos un corto vídeo de lo que fue esta experiencia.",
    image: "/images/producciones/SAMARA.jpg",
    url: "https://www.instagram.com/reel/DFOuqoqstdI/",
  },
];

// Detrás de cámara y vlogs (se muestran junto a los videos de TikTok)
export const behindTheScenes: Omit<Production, "type">[] = [
  {
    title: "Detrás de cámara de una propuesta de matrimonio",
    description:
      "Las fotos más especiales son aquellas que capturan emociones reales; en esta propuesta de matrimonio, nos escondimos sin que la novia lo supiera, obteniendo momentos llenos de emoción y una reacción inolvidable.",
    image: "/images/producciones/PROPUESTA.jpg",
    url: "https://www.instagram.com/reel/DIIKSX_sY7N/",
  },
  {
    title: "Un día de trabajo en la isla más poblada de Costa Rica",
    description:
      "Acá les compartimos un pequeño vlog de lo que es trabajar en la isla Chira, dentro del corto veremos cómo es el viaje y diversos pueblos que tiene la isla Chira, muy pocos conocen este destino.",
    image: "/images/producciones/CHIRA.jpg",
    url: null,
  },
  {
    title: "Detrás de cámara a una grabación de Miss Costa Rica",
    description:
      "Conozca un poco sobre el detrás de cámara que realizamos a Daniela Pérez, candidata a Miss Costa Rica 2025. Este reel muestra la riqueza cultural de Guanacaste, donde recorremos los 11 cantones de la provincia.",
    image: "/images/producciones/GALAFINAL.jpg",
    url: null,
  },
];

// TikTok
// user: tu usuario sin @ (ej. "pinedaphotography"). Si está vacío, no se muestra el botón.
// videos: cada video lleva su número (está al final del enlace) y un título corto:
//   https://www.tiktok.com/@usuario/video/7382225350710824222  →  id: "7382225350710824222"
// Ejemplo:
//   { id: "7382225350710824222", title: "Glamping Paraíso en Isla Venado" },
export const tiktok: { user: string; videos: { id: string; title: string }[] } = {
  user: "[TU_USUARIO_DE_TIKTOK]",
  videos: [],
};

export const tiktokProfile = (user: string) => `https://www.tiktok.com/@${user}`;