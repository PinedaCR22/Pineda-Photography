// =====================================================================
// LISTA CENTRAL DE SERVICIOS
// Todo lo de cada servicio vive aquí: textos, paquetes, precios y fotos.
// La página de cada servicio, el selector de /services y el carrusel del
// inicio leen de esta lista. Los servicios están agrupados por categoría.
//
// Para AGREGAR un servicio: copia un bloque { ... }, cambia sus datos y listo.
// La dirección será /services/<slug>.
// Para cambiar un PRECIO o un TEXTO: búscalo aquí y edítalo.
// =====================================================================

export type ServiceCategory = "Celebraciones" | "Sesiones" | "Cobertura de eventos" | "Negocios";

// Categorías: se muestran en el inicio y como pestañas en /services.
// "slug" es lo que aparece en la dirección: /services?categoria=<slug>
export type Category = {
  slug: string;
  name: ServiceCategory;
  description: string;
  cover: string;
};

export type ServicePackage = {
  name: string;
  price: string;
  priceNote?: string; // texto pequeño junto al precio (ej. "cuota mínima" u "o 150,000₡ con video")
  items?: string[]; // lo que incluye, en lista (recomendado)
  description?: string; // o un párrafo, si prefieres texto corrido
  extras?: { label: string; price: string }[]; // variantes con otro precio (ej. "Con Santa" 35,000₡)
};

export type Service = {
  slug: string; // la parte final de la dirección: /services/<slug>
  name: string;
  category: ServiceCategory;
  cover: string; // foto para el carrusel del inicio
  title: { lead: string; accent: string }; // título de la página; "accent" va en cursiva
  intro: string[];
  includes: string[];
  packages: ServicePackage[];
  note?: string;
  images: [string, string, string]; // 1: principal (horizontal), 2: "qué incluye" (vertical), 3: "paquetes" (vertical). Vacío = "Foto pendiente"
};

export const serviceCategories: Category[] = [
  {
    slug: "celebraciones",
    name: "Celebraciones",
    description: "Los momentos más importantes de tu vida y la de tu familia.",
    cover: "https://i.ibb.co/TDKpdfr1/image00004.webp",
  },
  {
    slug: "sesiones",
    name: "Sesiones",
    description: "Retratos al aire libre, en estudio y de temporada.",
    cover: "https://i.ibb.co/N6Hc1Y93/image00001.webp",
  },
  {
    slug: "cobertura",
    name: "Cobertura de eventos",
    description: "Certámenes de belleza, deportes, desfiles y eventos culturales.",
    cover: "https://i.ibb.co/hF0r8Lc5/image00002.webp",
  },
  {
    slug: "negocios",
    name: "Negocios",
    description: "Contenido visual para marcas, emprendimientos y propiedades.",
    cover: "https://i.ibb.co/fdkf4wmw/image00003.webp",
  },
];

export const services: Service[] = [
  // ───────────── Celebraciones ─────────────
  {
    slug: "boda",
    name: "Bodas",
    category: "Celebraciones",
    cover: "https://i.ibb.co/7NbRDtVL/FB-IMG-1795991700281.webp",
    title: { lead: "Capturamos tu gran día", accent: "con elegancia." },
    intro: [
      "Tu boda pasa en un día, pero las fotos se quedan para siempre. Nos enfocamos en las emociones reales, los detalles y las personas que te acompañan.",
    ],
    includes: [
      "Según el paquete, cubrimos desde la preparación de los novios hasta la recepción, con una sesión aparte para la pareja.",
      "Recibes todas las fotografías en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "120,000₡",
        items: [
          "Ceremonia y recepción.",
          "Todas las fotografías en alta resolución.",
        ],
      },
      {
        name: "Paquete 2",
        price: "180,000₡",
        items: [
          "Preparación de los novios.",
          "Ceremonia y recepción.",
          "Sesión de 15 fotos con los esposos.",
          "Todas las fotografías en alta resolución.",
        ],
      },
      {
        name: "Paquete 3",
        price: "250,000₡",
        items: [
          "Preparación de los novios.",
          "Ceremonia y recepción.",
          "Sesión de 15 fotos con los esposos.",
          "Todas las fotografías en alta resolución.",
          "Video resumen de la boda (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/pv1Bt0ZF/1001943630.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/N6vG0KJP/1001382375.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/01q8LY0/1001796248.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "propuestas-matrimonio",
    name: "Propuestas de matrimonio",
    category: "Celebraciones",
    cover: "https://i.ibb.co/6csdppHK/FB-IMG-1795991726255.webp",
    title: { lead: "Capturamos el momento", accent: "del «sí»." },
    intro: [
      "Una propuesta de matrimonio sucede en segundos y se recuerda toda la vida. Te ayudamos a planificar cómo fotografiarla para que no se pierda ningún detalle.",
      "Trabajamos con discreción: tu pareja no se dará cuenta de que estamos ahí hasta el momento indicado.",
    ],
    includes: [
      "Coordinación previa contigo para elegir el lugar, la hora y desde dónde tomaremos las fotos.",
      "Cobertura del momento de la propuesta y una sesión corta con la pareja justo después.",
      "Entrega de las fotografías editadas en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Paquete 2",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "quince-años",
    name: "15 años",
    category: "Celebraciones",
    cover: "https://i.ibb.co/wNmdnxWx/15a-os24.webp",
    title: { lead: "Celebra tus 15 años", accent: "con magia." },
    intro: [
      "Una noche que se espera por años. Fotografiamos la fiesta, a la familia y a la quinceañera en sus mejores momentos.",
    ],
    includes: [
      "Cobertura de la fiesta y un espacio para fotos con los invitados. En los paquetes 2 y 3 se suma una sesión individual con la quinceañera.",
      "Recibes todas las fotografías en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "80,000₡",
        items: [
          "2 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Todas las fotografías en alta resolución.",
        ],
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        items: [
          "3 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Sesión individual con la quinceañera.",
          "Todas las fotografías en alta resolución.",
        ],
      },
      {
        name: "Paquete 3",
        price: "120,000₡",
        items: [
          "4 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Sesión individual con la quinceañera.",
          "Todas las fotografías en alta resolución.",
        ],
        extras: [
          { label: "Con video resumen (aprox. 1 min)", price: "150,000₡" },
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/cXrq4kqr/Ing23.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/yD3HW6c/Fix-Plus-20250709-215556431.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/bjntDdBm/15a-os10.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "cumpleanos",
    name: "Cumpleaños",
    category: "Celebraciones",
    cover: "https://i.ibb.co/QLY0cKg/FB-IMG-1795992090992.webp",
    title: { lead: "Celebramos", accent: "cada año contigo." },
    intro: [
      "Un cumpleaños reúne a las personas que más quieres. Nos encargamos de capturar las risas, los abrazos y cada detalle de la celebración.",
      "Cubrimos cumpleaños de todas las edades: fiestas infantiles, celebraciones familiares y fiestas para adultos.",
    ],
    includes: [
      "Cobertura fotográfica del evento: decoración, invitados, el momento del pastel y la celebración completa.",
      "Entrega de las fotografías editadas en alta resolución, listas para compartir e imprimir.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: horas de cobertura y cantidad de fotos.]",
      },
      {
        name: "Paquete 2",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: horas de cobertura y cantidad de fotos.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "baby-shower",
    name: "Baby shower",
    category: "Celebraciones",
    cover: "https://i.ibb.co/TDXcsJMq/FB-IMG-1795992157892.webp",
    title: { lead: "Capturamos la dulzura de", accent: "tu baby shower." },
    intro: [
      "Un baby shower es un momento especial para celebrar la llegada de un nuevo miembro a la familia. En Pineda Photography nos encargamos de capturar cada sonrisa, emoción y detalle de este día tan especial.",
      "Desde las decoraciones, los juegos y las interacciones con familiares y amigos, buscamos que cada fotografía refleje el amor y la felicidad del evento.",
    ],
    includes: [
      "Nuestro servicio de fotografía para baby shower incluye cobertura completa del evento, sesiones con los futuros padres, familiares e invitados, así como capturas de la decoración y regalos.",
      "Además, ofrecemos sesiones previas con los padres, tomas espontáneas durante los juegos y detalles en alta calidad que harán de este evento un recuerdo inolvidable.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "70,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "90,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión previa de 15 fotografías a la pareja.",
      },
      {
        name: "Paquete 3",
        price: "170,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión previa de 15 fotografías con pareja. Este paquete también incluye un video editado recopilando los mejores momentos del baby shower (40 segundos a 1 minuto).",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "revelacion-genero",
    name: "Revelación de género",
    category: "Celebraciones",
    cover: "https://i.ibb.co/VcvvT88c/FB-IMG-1795991585487.webp",
    title: { lead: "La sorpresa más", accent: "esperada." },
    intro: [
      "Una revelación de género dura apenas unos segundos, pero las reacciones son irrepetibles. Nos encargamos de que ese momento quede guardado para siempre.",
      "Capturamos la sorpresa, las emociones de los futuros papás y la celebración con su familia y amigos.",
    ],
    includes: [
      "Cobertura de la decoración, los invitados y el momento de la revelación desde el mejor ángulo.",
      "Entrega de las fotografías editadas en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Paquete 2",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "primera-comunion",
    name: "Primera comunión",
    category: "Celebraciones",
    cover: "https://i.ibb.co/93VjR2n1/PCAlina1.webp",
    title: { lead: "Un día de fe", accent: "para recordar siempre." },
    intro: [
      "La primera comunión es un día muy especial para los niños y sus familias. Capturamos los detalles y los retratos de ese día.",
      "Puedes contratar una sesión individual para tu hijo o hija, o un paquete grupal para todo el grupo.",
    ],
    includes: [
      "Fotografías el día de la celebración: retratos individuales y con la familia.",
      "Entrega de las fotografías editadas en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete individual",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Paquete grupal",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: cantidad de niños, duración y fotos por niño.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia. A inicio de año la demanda es alta: reserva con anticipación.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "graduaciones",
    name: "Graduaciones",
    category: "Celebraciones",
    cover: "https://i.ibb.co/fzFYSr2m/FB-IMG-1795992475916.webp",
    title: { lead: "Inmortaliza tu", accent: "gran logro." },
    intro: [
      "La graduación es un momento único que marca el inicio de una nueva etapa. En Pineda Photography nos aseguramos de capturar cada detalle de este día especial, para que tengas recuerdos inolvidables que reflejen tu esfuerzo y dedicación.",
      "Ya sea una sesión individual, grupal o cobertura completa de graduación, nuestro enfoque profesional garantiza fotografías llenas de emoción, orgullo y alegría.",
    ],
    includes: [
      "Nuestro servicio de fotografía para graduaciones incluye sesiones individuales o en grupo, cobertura del evento de entrega de diplomas, fotografías espontáneas y retratos formales.",
      "Además, ofrecemos asesoramiento en poses y locaciones, asegurando imágenes elegantes y profesionales que puedas compartir con orgullo en tus redes sociales y álbumes familiares.",
    ],
    packages: [
      {
        name: "Paquete individual",
        price: "25,000₡",
        priceNote: "cuota mínima",
        description:
          "Este paquete aplica para cierta cantidad de estudiantes los cuales estén interesados en tener fotografías de su graduación (5 estudiantes mínimo), esto incluye 5 fotografías de cada uno en distintos momentos de la graduación.",
      },
      {
        name: "Paquete grupal",
        price: "100,000₡",
        priceNote: "cuota mínima",
        description:
          "Aplica para grupos de mínimo 20 estudiantes, esto incluye 5 fotografías de cada uno en distintos momentos de la graduación.",
      },
      {
        name: "Paquete 3",
        price: "200,000₡",
        priceNote: "cuota mínima",
        description:
          "Aplica para la cobertura de fotografías de la graduación con varios grupos o secciones, esto incluye 5 fotografías de cada uno en distintos momentos de la graduación, la cuota individual por estudiante es de 5 mil.",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "cenas",
    name: "Cenas de graduación",
    category: "Celebraciones",
    cover: "https://i.ibb.co/KpkpTBx5/1001914143.webp",
    title: { lead: "Capturamos tu cena de graduación", accent: "con estilo." },
    intro: [
      "En Pineda Photography sabemos que la cena de graduación es un momento de celebración y logro. Nos especializamos en registrar la elegancia y los detalles de esta ocasión tan especial.",
      "Desde los brindis hasta las conversaciones entre amigos, nos enfocamos en documentar esos instantes auténticos para que perduren en tu memoria.",
    ],
    includes: [
      "Cobertura completa de la cena, desde la llegada de los invitados hasta los brindis.",
      "Sesiones previas de retrato en el lugar de celebración y opciones de fotografías grupales y detalles decorativos.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "100,000₡",
        description:
          "Incluye la cobertura total del evento de graduación, entregando la totalidad de fotografías realizadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "180,000₡",
        description:
          "Incluye la cobertura total del evento de graduación, entregando la totalidad de fotografías realizadas en alta resolución. Además de 1 hora previa al evento para fotografías individuales y familiares en recepción.",
      },
      {
        name: "Paquete 3",
        price: "250,000₡",
        description:
          "Incluye la cobertura total del evento de graduación, entregando la totalidad de fotografías realizadas en alta resolución. Además de 1 hora previa al evento para fotografías individuales y familiares en recepción. Este paquete también incluye la producción de un vídeo que recopila los mejores momentos a lo largo del evento (40 segundos a 1 minuto).",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  // ───────────── Sesiones ─────────────
  {
    slug: "fotos-aire-libre",
    name: "Fotos al aire libre",
    category: "Sesiones",
    cover: "https://i.ibb.co/Y4rDCnXM/1001883040-1.webp",
    title: { lead: "Captura la belleza", accent: "natural." },
    intro: [
      "Playa, campo, montaña o el lugar que más te guste. Aprovechamos la luz natural para lograr fotos frescas y naturales.",
    ],
    includes: [
      "Te ayudamos a elegir el lugar y la hora con mejor luz, y te guiamos con las poses durante la sesión.",
      "Las fotos se entregan editadas y en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "20,000₡",
        items: [
          "1 hora de sesión.",
          "10 fotografías editadas.",
        ],
      },
      {
        name: "Paquete 2",
        price: "30,000₡",
        items: [
          "1 hora de sesión.",
          "15 fotografías editadas.",
        ],
      },
      {
        name: "Paquete 3",
        price: "40,000₡",
        items: [
          "2 horas de sesión.",
          "25 fotografías editadas.",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/mrxvdB4B/1001267685.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/LDQcFnT6/May14.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/pBLY4dMm/Fio6.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "fotos-estudio",
    name: "Fotos tipo estudio",
    category: "Sesiones",
    cover: "https://i.ibb.co/rKKM89V8/Est10.webp",
    title: { lead: "Captura profesional", accent: "y elegante." },
    intro: [
      "Retratos con luz controlada y fondo limpio. Ideal para fotos personales, familiares o profesionales.",
    ],
    includes: [
      "Iluminación profesional y fondo blanco o negro, a escoger. El estudio está en Santa Cruz, y también podemos llevar el equipo a otro lugar.",
      "Te guiamos con las poses para que las fotos se vean naturales.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "25,000₡",
        items: [
          "1 hora de sesión.",
          "10 fotografías editadas.",
          "Fondo blanco o negro.",
        ],
      },
      {
        name: "Paquete 2",
        price: "35,000₡",
        items: [
          "1 hora de sesión.",
          "15 fotografías editadas.",
          "Fondo blanco o negro.",
        ],
      },
      {
        name: "Paquete 3",
        price: "45,000₡",
        items: [
          "2 horas de sesión.",
          "25 fotografías editadas.",
          "Fondo blanco o negro.",
        ],
      },
    ],
    note: "Precio en nuestro estudio en Santa Cruz centro. Si la sesión es en otra ubicación, se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/k288M568/Maria6.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/LDVhphpb/1001762788.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/C3c36gKq/image4-28.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "sesiones-navidenas",
    name: "Sesiones navideñas",
    category: "Sesiones",
    cover: "https://i.ibb.co/YB2Kz2D5/Naza18.webp",
    title: { lead: "La Navidad,", accent: "en fotos para siempre." },
    intro: [
      "Fotos con ambiente navideño para familias, parejas, niños y mascotas. Puedes sumar fotos con Santa o con nieve.",
    ],
    includes: [
      "Ambientación navideña y guía de poses durante toda la sesión.",
      "Hay tres opciones: la sesión básica, con Santa (algunas de las fotos con él) o con máquina de nieve.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "30,000₡",
        priceNote: "Sesión básica",
        items: [
          "1 hora de sesión.",
          "10 fotografías editadas.",
        ],
        extras: [
          { label: "Con Santa", price: "35,000₡" },
          { label: "Con máquina de nieve", price: "40,000₡" },
        ],
      },
      {
        name: "Paquete 2",
        price: "40,000₡",
        priceNote: "Sesión básica",
        items: [
          "1 hora de sesión.",
          "15 fotografías editadas.",
        ],
        extras: [
          { label: "Con Santa", price: "45,000₡" },
          { label: "Con máquina de nieve", price: "50,000₡" },
        ],
      },
      {
        name: "Paquete 3",
        price: "50,000₡",
        priceNote: "Sesión básica",
        items: [
          "2 horas de sesión.",
          "25 fotografías editadas.",
        ],
        extras: [
          { label: "Con Santa", price: "55,000₡" },
          { label: "Con máquina de nieve", price: "60,000₡" },
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia. Cupos limitados en temporada navideña.",
    images: [
      "https://i.ibb.co/jkDRCrZs/1001914947.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/k6h9QGWt/Gen8.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/JwFVfMmp/image5-3.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  // ───────────── Cobertura de eventos ─────────────
  {
    slug: "certamenes-belleza",
    name: "Certámenes de belleza",
    category: "Cobertura de eventos",
    cover: "https://i.ibb.co/HfzMqxpy/FB-IMG-1795991712810.webp",
    title: { lead: "Fotografía para", accent: "certámenes de belleza." },
    intro: [
      "Los certámenes de belleza requieren un enfoque profesional para capturar la elegancia, la confianza y la personalidad de cada candidata.",
      "Contamos con experiencia en la cobertura de desfiles, sesiones previas y fotografía de gala, asegurando imágenes que reflejen profesionalismo y distinción.",
    ],
    includes: [
      "Nuestro servicio incluye fotografías de modelaje, retratos individuales, sesiones en estudio o exteriores y cobertura completa del certamen.",
      "Ofrecemos edición profesional para garantizar imágenes listas para redes sociales, portafolios o material publicitario.",
    ],
    packages: [
      {
        name: "Paquete individual",
        price: "25,000₡",
        description:
          "Incluye la cobertura de fotografías a una candidata en eventos de máxima duración de 2 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        description:
          "Incluye la cobertura de fotografías completal certamen, en evento de máxima duración de 3 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
      {
        name: "Paquete 3",
        price: "150,000₡",
        description:
          "Incluye la cobertura de fotografías completal certamen más un vídeo resumen con los mejores momentos del evento de máxima duración de 3 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/RTdGv07D/1771909701228.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/3YPJxhB8/1001811952-1.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/qP5HwL3/image2-34.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "deportivas",
    name: "Fotos deportivas",
    category: "Cobertura de eventos",
    cover: "https://i.ibb.co/Y7KY29TX/FB-IMG-1795991597800.webp",
    title: { lead: "Captura la intensidad", accent: "del momento." },
    intro: [
      "En la fotografía deportiva, cada fracción de segundo cuenta. Nos especializamos en capturar la acción en su máximo esplendor, inmortalizando la velocidad, la emoción y la determinación de cada deportista. Aplica para cualquier área deportiva o artística.",
      "Ya sea en un partido, una competencia o un entrenamiento, nuestro equipo está preparado para ofrecer imágenes impactantes con la mejor calidad y definición.",
    ],
    includes: [
      "Nuestro servicio de fotografía deportiva incluye cobertura de eventos completos, capturas en alta velocidad, edición profesional y entrega digital de las imágenes más impactantes de la jornada.",
      "Además, contamos con opciones de seguimiento personalizado para equipos, atletas individuales o torneos completos.",
    ],
    packages: [
      {
        name: "Paquete 1, cobertura individual",
        price: "25,000₡",
        description:
          "Incluye la cobertura de fotografías a una persona en eventos de máxima duración de 2 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
      {
        name: "Paquete 2, cobertura grupal",
        price: "60,000₡",
        description:
          "Incluye la cobertura de fotografías a un grupo de atletas, artístas etc.., en evento de máxima duración de 2 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
      {
        name: "Paquete 3",
        price: "80,000₡",
        description:
          "Incluye la cobertura de fotografías completa a un evento deportivo o artístico, en evento de máxima duración de 3 horas, la totalidad de fotografías realizadas son entregadas al cliente.",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/Kz0bxytQ/1001827052.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/rJBHnVf/1001887601-1.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/r8k26dw/1001821736.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "desfiles-eventos-culturales",
    name: "Desfiles y eventos culturales",
    category: "Cobertura de eventos",
    cover: "https://i.ibb.co/vC4fW3TG/FB-IMG-1795991765393.webp",
    title: { lead: "Documentamos la cultura", accent: "en movimiento." },
    intro: [
      "Cubrimos desfiles, festivales, actividades culturales y eventos institucionales, desde la preparación hasta el último momento.",
      "Fotografías pensadas para prensa, redes sociales y el archivo de tu organización.",
    ],
    includes: [
      "Cobertura fotográfica del evento, con la duración que necesites.",
      "Entrega de las fotografías editadas, listas para publicar.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Paquete 2",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  // ───────────── Negocios ─────────────
  {
    slug: "fotografia-negocios",
    name: "Fotografía para negocios",
    category: "Negocios",
    cover: "https://i.ibb.co/hRg4MKT0/FB-IMG-1795991678274.webp",
    title: { lead: "Contenido visual", accent: "para tu marca." },
    intro: [
      "Fotografiamos tu negocio, tus productos y a tu equipo en acción, para que tus clientes vean lo que haces y cómo lo haces.",
      "Ideal para tiendas, restaurantes, spas, emprendimientos y servicios profesionales que necesitan contenido para redes sociales, su sitio web o publicidad.",
    ],
    includes: [
      "Sesión en tu local o lugar de trabajo: espacios, productos y el proceso de tu servicio.",
      "Entrega de las fotografías editadas, listas para redes sociales y web.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Paquete 2",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "tomas-propiedades",
    name: "Tomas a propiedades",
    category: "Negocios",
    cover: "https://i.ibb.co/WNSPJhZh/FB-IMG-1795992180540.webp",
    title: { lead: "Fotografía profesional", accent: "para propiedades." },
    intro: [
      "La presentación visual de una propiedad es clave para atraer compradores o inquilinos. En Pineda Photography nos especializamos en capturar espacios con una iluminación óptima, resaltando los mejores ángulos y características de cada propiedad.",
      "Ya sea para venta, alquiler o promoción turística, ofrecemos tomas de alta calidad que aumentan el valor y atractivo de tu propiedad.",
    ],
    includes: [
      "Nuestro servicio de fotografía inmobiliaria incluye tanto imágenes como vídeos de alta calidad para interiores y exteriores, fotografía y producciones aéreas con drones y edición profesional para realzar los detalles clave de la propiedad.",
      "También brindamos asesoría en la preparación del espacio para garantizar resultados óptimos, asegurando una presentación visual atractiva para los clientes potenciales.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "40,000₡",
        description:
          "Incluye 1 hora de sesión fotográfica con 10 fotografías a la propiedad realizadas con drone.",
      },
      {
        name: "Paquete 2",
        price: "80,000₡",
        description:
          "Incluye 2 horas de sesión fotográfica con 10 fotografías a la propiedad realizadas con drone y un cortometraje a la propiedad con duración de máximo 40 segundos.",
      },
      {
        name: "Paquete 3",
        price: "100,000₡",
        description:
          "Incluye 3 horas de sesión fotográfica con 20 fotografías a la propiedad realizadas con drone y un cortometraje a la propiedad con una duración entre 40 segundos y 2 minutos.",
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "", // 2. ¿Qué incluye?: VERTICAL 4:5
      "", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
];

export const servicePath = (s: Service) => `/services/${s.slug}`;

export const getService = (slug?: string) => services.find((s) => s.slug === slug);

export const getCategoryByName = (name: ServiceCategory) => serviceCategories.find((c) => c.name === name)!;

export const servicesIn = (name: ServiceCategory) => services.filter((s) => s.category === name);