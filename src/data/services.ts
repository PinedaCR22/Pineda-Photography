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
  priceNote?: string; // texto pequeño junto al precio (ej. "cuota mínima")
  description: string;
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
  images: [string, string, string]; // 1: principal, 2: "qué incluye", 3: "paquetes"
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
      "En Pineda Photography entendemos que tu boda es un evento único e irrepetible. Nos especializamos en capturar la emoción, la alegría y los detalles más significativos de este día especial.",
      "Desde los preparativos, la ceremonia y la celebración, estamos atentos a cada instante para crear recuerdos inolvidables. Nuestro enfoque es contar la historia de tu boda con imágenes que reflejen el amor, la emoción y la autenticidad del momento.",
    ],
    includes: [
      "Nuestro servicio de fotografía de bodas incluye sesiones previas, cobertura completa del evento y sesiones post-boda. Nos aseguramos de capturar cada momento clave con una calidad excepcional.",
      "Además, ofrecemos asesoría previa para planificar cada detalle de la cobertura fotográfica, asegurando que no falte ninguna toma importante. Puedes optar por fotografías en exteriores, interiores o sesiones creativas según tu estilo y preferencia.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "100,000₡",
        description:
          "Incluye la cobertura total de la ceremonia y recepción de la boda, entregando la totalidad de fotografías realizadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "180,000₡",
        description:
          "Incluye la cobertura total de la ceremonia y recepción de la boda, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión de 10 fotografías con los esposos y la cobertura completa de la preparación de los novios.",
      },
      {
        name: "Paquete 3",
        price: "250,000₡",
        description:
          "Incluye la cobertura total de la ceremonia y recepción de la boda, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión de 10 fotografías con los esposos y la cobertura completa de la preparación de los novios. Este paquete también incluye un video editado recopilando los mejores momentos de la boda (40 segundos a 1 minuto).",
      },
    ],
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/bo1.jpg", "/images/servicios/bo2.jpg", "/images/servicios/bo3.jpg"],
  },
  {
    slug: "propuestas-matrimonio",
    name: "Propuestas de matrimonio",
    category: "Celebraciones",
    cover: "/images/producciones/PROPUESTA.jpg",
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: [
      "/images/producciones/PROPUESTA.jpg",
      "/images/servicios/propuesta2.jpg",
      "/images/servicios/propuesta3.jpg",
    ],
  },
  {
    slug: "quince-años",
    name: "15 años",
    category: "Celebraciones",
    cover: "https://i.ibb.co/wNmdnxWx/15a-os24.webp",
    title: { lead: "Celebra tus 15 años", accent: "con magia." },
    intro: [
      "En Pineda Photography capturamos la esencia de este día tan especial. Cada sonrisa, cada emoción y cada momento inolvidable quedará inmortalizado en fotografías llenas de vida.",
      "Nuestra experiencia nos permite destacar los detalles más hermosos de tu celebración, creando recuerdos únicos que te acompañarán para siempre.",
    ],
    includes: [
      "Nuestro paquete de fotografía para quince años incluye sesiones previas, cobertura total del evento y edición profesional de imágenes.",
      "También ofrecemos asesoramiento en poses y locaciones, asegurando que cada toma refleje tu personalidad y el estilo que deseas para tu sesión.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "80,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión previa de 15 fotografías a la quinceañera.",
      },
      {
        name: "Paquete 3",
        price: "180,000₡",
        description:
          "Incluye la cobertura total del evento, entregando la totalidad de fotografías realizadas en alta resolución. Además de una sesión previa de 15 fotografías con pareja. Este paquete también incluye un video editado recopilando los mejores momentos del 15 años (40 segundos a 1 minuto).",
      },
    ],
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/151.jpg", "/images/servicios/152.jpg", "/images/servicios/153.jpg"],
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: [
      "/images/servicios/cumple1.jpg",
      "/images/servicios/cumple2.jpg",
      "/images/servicios/cumple3.jpg",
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/bs1.jpg", "/images/servicios/bs2.jpg", "/images/servicios/bs3.jpg"],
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: [
      "/images/servicios/revelacion1.jpg",
      "/images/servicios/revelacion2.jpg",
      "/images/servicios/revelacion3.jpg",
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
    note: "Al inicio del año la demanda es alta. Reserva con anticipación.",
    images: [
      "/images/servicios/comunion1.jpg",
      "/images/servicios/comunion2.jpg",
      "/images/servicios/comunion3.jpg",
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/gr1.jpg", "/images/servicios/gr2.jpg", "/images/servicios/gr3.jpg"],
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/ce1.jpg", "/images/servicios/ce2.jpg", "/images/servicios/ce3.jpg"],
  },
  // ───────────── Sesiones ─────────────
  {
    slug: "fotos-aire-libre",
    name: "Fotos al aire libre",
    category: "Sesiones",
    cover: "https://i.ibb.co/Y4rDCnXM/1001883040-1.webp",
    title: { lead: "Captura la belleza", accent: "natural." },
    intro: [
      "Las sesiones de fotos al aire libre son perfectas para capturar la esencia de la naturaleza y la espontaneidad de cada persona. En Pineda Photography nos especializamos en aprovechar la luz natural y los paisajes más impresionantes para crear imágenes vibrantes y memorables.",
      "Ofrecemos sesiones en bosques, playas, montañas, parques y cualquier entorno natural que resalte la personalidad y el estilo de nuestros clientes.",
    ],
    includes: [
      "Nuestras sesiones de fotos al aire libre incluyen asesoramiento en locaciones, dirección de poses y edición profesional de imágenes. Nos aseguramos de que cada fotografía capture la magia del entorno y la esencia de nuestros clientes.",
      "Además, ofrecemos sugerencias de horario para obtener la mejor iluminación ya sea natural o artificial mediante equipo profesional.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "15,000₡",
        description: "Incluye 1 hora de sesión fotográfica y 15 fotografías editadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "25,000₡",
        description: "Incluye 2 horas de sesión fotográfica y 25 fotografías editadas en alta resolución.",
      },
      {
        name: "Paquete 3",
        price: "30,000₡",
        description: "Incluye 1 hora de sesión fotográfica y 40 fotografías editadas en alta resolución.",
      },
    ],
    note: "Estos precios aplican para las ciudades de Santa Cruz o Nicoya. Para otras ubicaciones, se aplica un costo adicional.",
    images: [
      "/images/servicios/SERVICE1.jpg",
      "/images/servicios/SERVICE2.jpg",
      "/images/servicios/SERVICE3.jpg",
    ],
  },
  {
    slug: "fotos-estudio",
    name: "Fotos tipo estudio",
    category: "Sesiones",
    cover: "https://i.ibb.co/rKKM89V8/Est10.webp",
    title: { lead: "Captura profesional", accent: "y elegante." },
    intro: [
      "Las sesiones de fotos en estudio permiten capturar imágenes con una iluminación controlada y fondos personalizados para lograr un estilo profesional y elegante. Son perfectas para retratos, fotografías familiares, sesiones corporativas o artísticas.",
      "En Pineda Photography contamos con equipos de iluminación de alta calidad, fondos personalizados y una dirección detallada para cada sesión.",
    ],
    includes: [
      "Nuestro servicio de fotografía en estudio incluye iluminación profesional, fondos personalizados color negro, blanco y vino, el estudio se encuentra en Santa Cruz pero podemos movilizar el equipo si el cliente lo desea.",
      "También ofrecemos asesoría sobre vestuario y poses, garantizando un resultado natural y estilizado en cada toma.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "20,000₡",
        description: "Incluye 1 hora de sesión fotográfica y 10 fotografías editadas en alta resolución.",
      },
      {
        name: "Paquete 2",
        price: "25,000₡",
        description: "Incluye 2 horas de sesión fotográfica y 15 fotografías editadas en alta resolución.",
      },
      {
        name: "Paquete 3",
        price: "35,000₡",
        description: "Incluye 2 horas de sesión fotográfica y 30 fotografías editadas en alta resolución.",
      },
    ],
    note: "Estos precios aplican en nuestro estudio de Santa Cruz, Guanacaste. Para otras ubicaciones, se aplica un costo adicional.",
    images: ["/images/servicios/EST3.jpg", "/images/servicios/EST2.jpg", "/images/servicios/EST1.jpg"],
  },
  {
    slug: "sesiones-navidenas",
    name: "Sesiones navideñas",
    category: "Sesiones",
    cover: "https://i.ibb.co/jkDRCrZs/1001914947.webp",
    title: { lead: "La Navidad,", accent: "en fotos para siempre." },
    intro: [
      "Por segundo año, abrimos nuestras sesiones navideñas. Creamos un ambiente festivo para que guardes el recuerdo de esta época con las personas que más quieres.",
      "Ideales para familias, parejas, niños y también para tus mascotas.",
    ],
    includes: [
      "Sesión fotográfica con ambientación navideña y dirección durante toda la sesión para lograr fotos naturales.",
      "Entrega de las fotografías editadas en alta resolución, perfectas para tarjetas, regalos o tus redes sociales.",
    ],
    packages: [
      {
        name: "Sesión individual o pareja",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración y cantidad de fotos.]",
      },
      {
        name: "Sesión familiar",
        price: "[PRECIO]₡",
        description: "[Describe aquí qué incluye: duración, cantidad de personas y de fotos.]",
      },
    ],
    note: "Cupos limitados durante la temporada navideña. Reserva con anticipación.",
    images: [
      "/images/servicios/navidad1.jpg",
      "/images/servicios/navidad2.jpg",
      "/images/servicios/navidad3.jpg",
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/be1.jpg", "/images/servicios/be2.jpg", "/images/servicios/be3.jpg"],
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/dp1.jpg", "/images/servicios/dp2.jpg", "/images/servicios/dp3.jpg"],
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
    images: [
      "/images/servicios/desfile1.jpg",
      "/images/servicios/desfile2.jpg",
      "/images/servicios/desfile3.jpg",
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
    images: [
      "/images/servicios/negocio1.jpg",
      "/images/servicios/negocio2.jpg",
      "/images/servicios/negocio3.jpg",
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
    note: "Desplazamiento incluido en Nicoya y Santa Cruz. Otras ubicaciones con costo adicional.",
    images: ["/images/servicios/pro1.jpg", "/images/servicios/pro2.jpg", "/images/servicios/pro3.jpg"],
  },
];

export const servicePath = (s: Service) => `/services/${s.slug}`;

export const getService = (slug?: string) => services.find((s) => s.slug === slug);

export const getCategoryByName = (name: ServiceCategory) => serviceCategories.find((c) => c.name === name)!;

export const servicesIn = (name: ServiceCategory) => services.filter((s) => s.category === name);