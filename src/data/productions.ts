// =====================================================================
// PRODUCCIONES
// Todo el contenido de /productions vive aquí.
//
// - heroImage: la foto de la portada.
// - productionTypes: las categorías (botones de filtro).
// - productions: los trabajos, cada uno con su categoría.
// - series: la serie Voces de Esperanza (aparece como una categoría, al final).
// - tiktok: tu usuario y los videos de TikTok.
// - behindTheScenes: detrás de cámara y vlogs.
//
// Para AGREGAR un trabajo: copia un bloque { ... } y cambia sus datos.
// "url" es el enlace al video. Si todavía no tiene, usa null.
// "image" es la portada (enlace de ImgBB). Vacío ("") = "Foto pendiente".
// Se muestran en el mismo orden en que están escritos aquí (del más nuevo al más viejo).
// =====================================================================

export type ProductionType = { slug: string; name: string; description: string };

export type Production = {
  type: string; // slug de la categoría
  title: string;
  description: string;
  year: number;
  image: string;
  url: string | null;
};

// ─────────────────────────────────────────────────────────────
// PORTADA: una sola foto (enlace de ImgBB), igual que en Servicios.
// Vacía ("") = la portada queda con fondo oscuro.
// ─────────────────────────────────────────────────────────────
export const heroImage = "https://i.ibb.co/Vpwm3vfh/IMG-0712.webp";

// Las categorías aparecen en este orden en la barra de filtros.
// Al final van "Voces de Esperanza" y "Todas" (se agregan solas en la página).
export const productionTypes: ProductionType[] = [
  {
    slug: "eventos",
    name: "Eventos",
    description:
      "Galas, celebraciones y actividades que cubrimos de principio a fin, para que lo vivido ese día quede contado en un solo video.",
  },
  {
    slug: "musica-y-folclor",
    name: "Música y folclor",
    description:
      "Videos musicales y de danza que le dan imagen a la música guanacasteca y a quienes la mantienen viva.",
  },
  {
    slug: "negocios",
    name: "Negocios",
    description:
      "Contenido para hoteles, tours y empresas: videos pensados para mostrar lo que ofreces y atraer a tus clientes.",
  },
  {
    slug: "proyectos-propios",
    name: "Proyectos propios",
    description:
      "Producciones que nacieron de nosotros, sin cliente de por medio: historias, lugares y temas que nos inspiran.",
  },
  {
    slug: "candidatas-y-reinas",
    name: "Candidatas y reinas",
    description:
      "Contenido creado para candidatas y reinas de certámenes: promocionales, sesiones y entrevistas que acompañan su camino.",
  },
];

export const productions: Production[] = [
  // ───────────── Eventos ─────────────
  {
    type: "eventos",
    title: "Cena de graduación · Escuela de San Blas de Carrillo",
    description:
      "Una noche llena de energía para despedir una etapa. Junto a Arcade Events capturamos los mejores momentos de esta cena de graduación, al ritmo de la fiesta de principio a fin.",
    year: 2026,
    image: "https://i.ibb.co/xqD2gc8V/1001914241.webp",
    url: "https://www.instagram.com/reel/DgQz2GkRo14/",
  },
  {
    type: "eventos",
    title: "RecaudAmor · Fiestas de Santa Cruz",
    description:
      "Durante el día del 18 de julio, decenas de jóvenes salieron con sus alcancías a recaudar fondos para la Asociación Clínica del Dolor y Cuidados Paliativos. Un recordatorio de que cuando un pueblo se une, el amor también salva vidas.",
    year: 2026,
    image: "https://i.ibb.co/cXQP7kj9/1001859990.webp",
    url: "https://www.instagram.com/reel/Da_okSrhj81/",
  },
  {
    type: "eventos",
    title: "Gala final Miss Universe Puntarenas 2026",
    description:
      "Como fotógrafo oficial del certamen, nos encargamos también del video de la gala. Desde los nervios en el camerino hasta el momento en que Alexia Sánchez fue coronada como la nueva reina de Puntarenas.",
    year: 2026,
    image: "https://i.ibb.co/FbpjvhDJ/1001799047.webp",
    url: "https://www.instagram.com/reel/DVHA96Ikete/",
  },
  {
    type: "eventos",
    title: "Presentación de candidatas al certamen de Miss Universe Guanacaste",
    description:
      "En febrero del 2025 fuimos parte del equipo de prensa para la presentación de candidatas al certamen de Miss Universe Guanacaste en el castillo de Lilo. Este video resume lo que fue esta experiencia.",
    year: 2025,
    image: "https://i.ibb.co/yF8xKJKP/PRESENTACIONMU.webp",
    url: "https://www.instagram.com/reel/DF-2H3Wuiw1/",
  },

  // ───────────── Candidatas y reinas ─────────────
  {
    type: "candidatas-y-reinas",
    title: "Samaria Montero · Virreina de Miss Universe Costa Rica 2026",
    description:
      "Orgullosamente guanacasteca, Samaria celebra la Anexión del Partido de Nicoya desde la Hacienda El Viejo Wetlands, en Carrillo. Un mensaje lleno de orgullo guanacasteco para el 25 de julio.",
    year: 2026,
    image: "https://i.ibb.co/dsZw78P6/image3-15.webp",
    url: "https://www.instagram.com/reel/DbOYRRxha2y/",
  },
  {
    type: "candidatas-y-reinas",
    title: "Nazaret López · Reina de las fiestas de Nicoya 2026",
    description:
      "A caballo, bailando folclor y frente a la iglesia colonial: Nazaret nos muestra la esencia de Nicoya en un video lleno de tradición para celebrar la Anexión.",
    year: 2026,
    image: "https://i.ibb.co/rRRMrhNW/image2-21.jpg",
    url: "https://www.instagram.com/reel/DbOFlDahmv2/",
  },
  {
    type: "candidatas-y-reinas",
    title: "Entrevista con Alexia Sánchez · Miss Universe Puntarenas 2026",
    description:
      "Esta vez nos pusimos frente a cámara. Conversamos con Alexia sobre su preparación, su camino en el certamen y sus sueños rumbo a Miss Universe Costa Rica 2026.",
    year: 2026,
    image: "https://i.ibb.co/zTGmpXdJ/image3-7.webp",
    url: "https://www.instagram.com/reel/DYqa0XwsJmG/",
  },
  {
    type: "candidatas-y-reinas",
    title: "Mariana Morales · Miss Universe Puntarenas",
    description:
      "Sol, mar y mucha elegancia. Acompañamos a Mariana, candidata a Miss Universe Costa Rica 2025, en una sesión frente a la playa de Puntarenas para llevar su imagen a las redes.",
    year: 2025,
    image: "https://i.ibb.co/9mTRTKr3/1001270760-1.webp",
    url: "https://www.instagram.com/reel/DJxvBXosiGS/",
  },
  {
    type: "candidatas-y-reinas",
    title: "La historia de Rochita, interpretada por Elizabeth Cabalceta",
    description:
      "Un video promocional para Elizabeth, quien en ese entonces era candidata de las fiestas típicas nacionales 2025. Este trabajo combina la historia de una mujer luchadora con diferentes lugares de interés del cantón de Santa Cruz.",
    year: 2024,
    image: "https://i.ibb.co/cSR93wrX/ELIZABETH.webp",
    url: "https://www.instagram.com/reel/DDxOxp8poq5/",
  },

  // ───────────── Música y folclor ─────────────
  {
    type: "musica-y-folclor",
    title: "Producción El secreto del Diriá",
    description:
      "Enfocada en promover el parque nacional Diriá, esta producción combina la música folklórica y una historia de amor, destacando la emotividad y la belleza de cada rincón de este enigmático lugar.",
    year: 2025,
    image: "https://i.ibb.co/bjmfHsPd/SECRETODIRIA.webp",
    url: "https://www.instagram.com/reel/DOPSgHACSCI/",
  },
  {
    type: "musica-y-folclor",
    title: "Teja y Alfeñique · «Vengo»",
    description:
      "Folclor en el corazón de la Ciudad Folclórica: Teja y Alfeñique baila «Vengo» de Tierra Nueva en el anfiteatro Carlos Rodríguez Santana.",
    year: 2025,
    image: "https://i.ibb.co/RkBkWX4H/IMG-9843-01.webp",
    url: "https://www.instagram.com/reel/DOFek88gv_A/",
  },
  {
    type: "musica-y-folclor",
    title: "Teja y Alfeñique · «Canta Guanacaste»",
    description:
      "El grupo folclórico Teja y Alfeñique baila «Canta Guanacaste» de Tierra Nueva en el Santuario Nacional Santo Cristo de Esquipulas, uno de los lugares más emblemáticos de Santa Cruz.",
    year: 2025,
    image: "https://i.ibb.co/0xtvtCr/IMG-9863-01.webp",
    url: "https://www.instagram.com/reel/DN-2FFqAur9/",
  },
  {
    type: "musica-y-folclor",
    title: "Producción Santa Cruz / Los Chocuacos",
    description:
      "Una de las canciones folklóricas más queridas en el cantón de Santa Cruz, con Nano Rosales como cantautor y un variado elenco de artistas locales, hemos realizado el video oficial para esta hermosa canción.",
    year: 2024,
    image: "https://i.ibb.co/gkz3Np5/SANTA-CRUZ.webp",
    url: "https://www.instagram.com/reel/C1xKvApOJYO/",
  },
  {
    type: "musica-y-folclor",
    title: "Contramarea · Malpaís",
    description:
      "Una historia de amor entre un nicaragüense y una tica, contada como un cuento de abuelo a nieta. Uno de nuestros primeros trabajos, donde le dimos vida a cada verso de la canción a orillas del Tempisque.",
    year: 2024, // va de último a propósito: es de los primeros trabajos
    image: "https://i.ibb.co/QjFn9vgW/DJI-0240-01.webp",
    url: "https://www.instagram.com/reel/C_g9TPQv-FJ/",
  },

  // ───────────── Proyectos propios ─────────────
  {
    type: "proyectos-propios",
    title: "Yo lo llamo hogar",
    description:
      "Muchos le dicen paraíso; nosotros le decimos hogar. Un video propio para el 25 de julio que recorre las playas, la naturaleza y la cultura de la provincia, porque qué lindo ser tico, pero más lindo ser guanacasteco.",
    year: 2026,
    image: "https://i.ibb.co/mV0TjVDx/DJI-0621.webp",
    url: "https://www.instagram.com/reel/DbOA4JURULi/",
  },
  {
    type: "proyectos-propios",
    title: "Tengo · Un recorrido por Guanacaste",
    description:
      "Al ritmo de «Tengo» de Los Ajenos, recorrimos distintos rincones de Guanacaste junto a Nazaret López; Elizabeth Cabalceta, reina de las fiestas típicas nacionales 2025; y Daniela Pérez, virreina de Miss Universe Costa Rica 2025.",
    year: 2025,
    image: "https://i.ibb.co/5gTPxHw1/image1-15.webp",
    url: "https://www.instagram.com/reel/DR5CG5pEVvp/",
  },
  {
    type: "proyectos-propios",
    title: "Guanacaste, la tierra prometida",
    description:
      "Producción que destaca varios puntos de Guanacaste, desde sus playas, cultura y paisajes. Con la narración del retahilero Carlos Leiton, este trabajo fue emotivo ya que se realizó en fechas donde la provincia se vio afectada por inundaciones.",
    year: 2024,
    image: "https://i.ibb.co/5X94yRxw/GUANACASTE.webp",
    url: "https://www.instagram.com/reel/DCiFHKKpaCc/",
  },
  {
    type: "proyectos-propios",
    title: "Producción Legado Guanacasteco",
    description:
      "En julio del 2024, Guanacaste celebró su bicentenario de pertenecer a Costa Rica; por ello, realizamos este pequeño documental que destaca las costumbres y tradiciones de cada cantón de la provincia.",
    year: 2024,
    image: "https://i.ibb.co/ywg6sfb/LEGADO.webp",
    url: "https://www.instagram.com/reel/C9xrngEPC_A/",
  },
  {
    type: "proyectos-propios",
    title: "Sobrevolando el Lago Atitlán, Guatemala",
    description:
      "En el verano de 2024 estuvimos de viaje por Guatemala, en este viaje realizamos varias tomas con drone desde los diferentes pueblos como Panajachel, San Pedro, San Juan y San Marcos.",
    year: 2024,
    image: "https://i.ibb.co/fzHcpTRP/ATITLAN.webp",
    url: "https://www.instagram.com/reel/C9ijXhlv4ah/",
  },

  // ───────────── Negocios ─────────────
  {
    type: "negocios",
    title: "Avistamiento de delfines con Samara Adventure",
    description:
      "En el 2024 ganamos un premio fotográfico el cual consistió en un tour de avistamiento de delfines con Samara Adventure. Acá les compartimos un corto vídeo de lo que fue esta experiencia.",
    year: 2025,
    image: "https://i.ibb.co/BmzWq6S/SAMARA.webp",
    url: "https://www.instagram.com/reel/DFOuqoqstdI/",
  },
  {
    type: "negocios",
    title: "Contenido publicitario para Hotel Cañón de la Vieja Lodge",
    description:
      "Durante el invierno del año 2024 estuvimos a cargo de la grabación de algunas actividades y habitaciones que ofrece el Hotel Cañón de la Vieja Lodge, ubicado a 15 minutos de la ciudad de Liberia.",
    year: 2024,
    image: "https://i.ibb.co/GQYh0qWY/CANON.webp",
    url: "https://www.instagram.com/reel/DFf3lopp85o/",
  },
];

// ─────────────────────────────────────────────────────────────
// SERIE: VOCES DE ESPERANZA
// Aparece como una categoría ("Voces de Esperanza") con sus 7 videos.
// ─────────────────────────────────────────────────────────────
export type Episode = { letter: string; word: string; description: string; image: string; url: string | null };

export const series = {
  title: "Voces de Esperanza",
  word: "HUMANO",
  year: 2026,
  partner: "Asociación Clínica del Dolor y Cuidados Paliativos de Santa Cruz",
  description:
    "6 historias reales, 6 letras que forman una palabra: HUMANO. Una miniserie producida junto a la Asociación Clínica del Dolor y Cuidados Paliativos de Santa Cruz, que da voz a quienes viven el cáncer de cerca y a quienes los acompañan.",
  intro: {
    description: "Un adelanto de las historias que tocaron el corazón de Santa Cruz.",
    image: "https://i.ibb.co/pv5tyBBH/image2-12.webp", // portada de la introducción (ImgBB)
    url: "https://www.instagram.com/reel/DZ3fc1KP7VT/",
  },
  episodes: [
    {
      letter: "H",
      word: "Historia",
      description:
        "Carlos Arrieta nos cuenta cómo acompañó a su esposa hasta el final y lo que la Clínica del Dolor significó para su familia.",
      image: "https://i.ibb.co/Rq03B9Q/Photo-1782520713285.webp",
      url: "https://www.instagram.com/reel/DaQgYecB04l/",
    },
    {
      letter: "U",
      word: "Unión",
      description:
        "La doctora Marianela Somarribas comparte cómo enfrentó el cáncer y la fuerza que encontró en quienes la rodean.",
      image: "https://i.ibb.co/GfTTLHMV/Photo-1782520713666.webp",
      url: "https://www.instagram.com/reel/DaVpZHuuh3z/",
    },
    {
      letter: "M",
      word: "Motivación",
      description: "La licenciada Aurora Juárez nos habla de lo que la impulsa a seguir adelante cada día.",
      image: "https://i.ibb.co/3yY3q4Hn/Photo-1782520714340.webp",
      url: "https://www.instagram.com/reel/DaihjsBSC0A/",
    },
    {
      letter: "A",
      word: "Aprendizaje",
      description: "Una joven paciente comparte su experiencia con una valentía que no deja a nadie indiferente.",
      image: "https://i.ibb.co/b50Y4f7H/Photo-1782520714013.webp",
      url: "https://www.instagram.com/reel/DatlJY2JIo4/",
    },
    {
      letter: "N",
      word: "Nosotros",
      description:
        "El licenciado Rafael Gutiérrez, entonces presidente de la asociación, nos cuenta quiénes son, qué hacen y hacia dónde van.",
      image: "https://i.ibb.co/ychyWMq0/Photo-1782520714696.webp",
      url: "https://www.instagram.com/reel/Da0jS9GsMs6/",
    },
    {
      letter: "O",
      word: "Orientación",
      description:
        "La doctora Ana Villegas nos acerca a la realidad del cáncer desde la Clínica del Dolor: sus procesos, sus casos y sus cifras.",
      image: "https://i.ibb.co/gbBwCSTj/Photo-1782520761321.webp",
      url: "https://www.instagram.com/reel/Da3IRKxhmR_/",
    },
  ] as Episode[],
};

// ─────────────────────────────────────────────────────────────
// TIKTOK
// id: el número al final del enlace largo de TikTok:
//   https://www.tiktok.com/@usuario/video/7715627436276206869 → "7715627436276206869"
// Los videos se cargan solo cuando alguien toca la tarjeta (así la página carga rápido).
// ─────────────────────────────────────────────────────────────
export type TikTokVideo = { id: string; title: string; image?: string };

export const tiktok: { user: string; videos: TikTokVideo[] } = {
  user: "pineda_photography_cr",
  videos: [
    {
      id: "7715627436276206869",
      title: "Santo Cristo de Esquipulas, patrimonio de la humanidad",
      image: "https://i.ibb.co/n8mt0LwV/1000283054-01.webp",
    },
    {
      id: "7705584355049000212",
      title: "5 datos del Parque Nacional Diriá en Santa Cruz",
      image: "https://i.ibb.co/G453f0JV/DJI-0678.webp",
    },
    {
      id: "7692240273715268884",
      title: "Fin de semana en Glamping Paraíso, Isla Venado",
      image: "https://i.ibb.co/6J8j38f7/image00001.webp",
    },
    {
      id: "7685190893938298133",
      title: "Visitamos la mejor pizzería de Guanacaste según Google Maps y Tripadvisor",
      image: "https://i.ibb.co/xSD9wMnM/image00002.webp",
    },
    {
      id: "7674780941943950612",
      title: "Nos fuimos a conocer el punto más alto de Santa Cruz, Guanacaste",
      image: "https://i.ibb.co/W4kBGc8q/image00004.webp",
    },
    {
      id: "7670010216884243733",
      title: "Un pueblo abandonado en Nicoya: Las Lajas",
      image: "https://i.ibb.co/q3Q679YG/image00003.webp",
    },
    {
      id: "7668153323341483285",
      title: "Recorrimos 200 km para vivir el 25 de julio en distintas zonas de Guanacaste",
      image: "https://i.ibb.co/23B2zGxj/image3-8-3.webp",
    },
    {
      id: "7666312460739480853",
      title: "Nuestra experiencia en el Festival de la Tortilla en Corralillo",
      image: "https://i.ibb.co/PGGctH4S/image4-2.webp",
    },
    {
      id: "7665187849268137236",
      title: "La historia detrás de la serie Voces de Esperanza",
      image: "https://i.ibb.co/BKy9V9Mp/Chat-GPT-Image-14-jul-2026-21-30-30.webp",
    },
  ],
};

export const tiktokProfile = (user: string) => `https://www.tiktok.com/@${user}`;
export const tiktokVideoUrl = (user: string, id: string) => `https://www.tiktok.com/@${user}/video/${id}`;

// ─────────────────────────────────────────────────────────────
// DETRÁS DE CÁMARA
// Si "url" es un video de TikTok, se reproduce dentro de la página, igual que los TikToks de arriba.
// Usa el enlace LARGO (el que trae /video/ y un número), no el corto de vt.tiktok.com:
//   https://www.tiktok.com/@pineda_photography_cr/video/7490377764336389382
// Para sacarlo: abre el enlace corto en el navegador y copia la dirección a la que te lleva.
// ─────────────────────────────────────────────────────────────
export const behindTheScenes: Omit<Production, "type" | "year">[] = [
  {
    title: "Detrás de cámara de una propuesta de matrimonio",
    description:
      "Las fotos más especiales son aquellas que capturan emociones reales; en esta propuesta de matrimonio, nos escondimos sin que la novia lo supiera, obteniendo momentos llenos de emoción y una reacción inolvidable.",
    image: "https://i.ibb.co/pBnYW6V8/PROPUESTA.webp",
    url: "https://www.tiktok.com/@pineda_photography_cr/video/7490377764336389382",
  },
  {
    title: "Detrás de cámara: 15 años en Hacienda Pinilla",
    description:
      "Una sesión de 15 años entre el mar y el atardecer de Hacienda Pinilla. Así se vivió, del otro lado de la cámara, una tarde pensada solo para ella.",
    image: "https://i.ibb.co/WpPpt0qm/1751771001093.webp",
    url: "https://www.tiktok.com/@pineda_photography_cr/video/7528569837644221752",
  },
  {
    title: "Detrás de cámara: 15 años en Playa Flamingo",
    description:
      "Vestido, arena y olas en Playa Flamingo. Te mostramos cómo creamos las fotos de esta quinceañera, desde las poses hasta la luz perfecta.",
    image: "https://i.ibb.co/6RR9BjgL/15a-os2.webp",
    url: "https://www.tiktok.com/@pineda_photography_cr/video/7688548113966976277",
  },
];