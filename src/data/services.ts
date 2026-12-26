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
  extraHour?: string; // precio de la hora extra (solo eventos)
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
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "150,000₡",
        items: ["5 horas de cobertura.", "Ceremonia y recepción.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "220,000₡",
        items: [
          "8 horas de cobertura.",
          "Preparación de los novios, ceremonia y recepción.",
          "Sesión previa de 15 fotos con los esposos.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "300,000₡",
        items: [
          "8 horas de cobertura.",
          "Preparación de los novios, ceremonia y recepción.",
          "Sesión previa de 15 fotos con los esposos.",
          "Todas las fotos editadas, en digital.",
          "Video resumen de la boda (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "30,000₡",
    images: [
      "https://i.ibb.co/pv1Bt0ZF/1001943630.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/Y4NkyDXc/pixelup-1752079559198.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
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
      "Una propuesta sucede en segundos y se recuerda toda la vida. Planeamos contigo dónde y cómo fotografiarla, y nos escondemos hasta el momento indicado.",
    ],
    includes: [
      "Coordinamos contigo el lugar, la hora y desde dónde tomaremos las fotos, sin que tu pareja se dé cuenta.",
      "Después del «sí» hacemos una sesión con los dos para aprovechar la emoción del momento.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "40,000₡",
        items: [
          "Coordinación previa del lugar y la hora.",
          "Fotos del momento de la propuesta.",
          "Mini sesión de 30 minutos con la pareja.",
          "15 fotografías editadas, en digital.",
        ],
      },
      {
        name: "Paquete 2",
        price: "60,000₡",
        items: [
          "Coordinación previa del lugar y la hora.",
          "Fotos del momento de la propuesta.",
          "Sesión de 1 hora con la pareja.",
          "30 fotografías editadas de forma digital.",
        ],
        extras: [{ label: "Con video del momento", price: "100,000₡" }],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/1YKM7pfP/IMG-7819-01.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/zHrCvq3q/IMG-9372.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/GQWS84m1/1001268742.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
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
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "100,000₡",
        items: [
          "3 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 2",
        price: "130,000₡",
        items: [
          "4 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Sesión previa con la quinceañera.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "180,000₡",
        items: [
          "4 horas de cobertura.",
          "30 minutos de fotos con los invitados.",
          "Sesión previa con la quinceañera.",
          "Todas las fotos editadas, en digital.",
          "Video resumen de la fiesta (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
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
      "Un cumpleaños reúne a las personas que más quieres. Capturamos las risas, los abrazos y cada detalle de la celebración, para cualquier edad.",
    ],
    includes: [
      "Decoración, invitados, el momento del pastel y la celebración completa.",
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "80,000₡",
        items: ["3 horas de cobertura.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        items: [
          "4 horas de cobertura.",
          "Media hora de sesión de fotos con la persona que cumple años.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "140,000₡",
        items: [
          "4 horas de cobertura.",
          "Media hora de sesión de fotos con la persona que cumple años.",
          "Todas las fotos editadas, en digital.",
          "Video resumen del cumpleaños (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
    images: [
      "https://i.ibb.co/67JDNXkR/1001113924.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/WNfw4c12/image00006.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/tTzkwzKM/1001300030.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "baby-shower",
    name: "Baby shower",
    category: "Celebraciones",
    cover: "https://i.ibb.co/TDXcsJMq/FB-IMG-1795992157892.webp",
    title: { lead: "Capturamos la dulzura de", accent: "tu baby shower." },
    intro: [
      "Celebramos la llegada de un nuevo integrante a la familia: la decoración, los juegos y la emoción de los futuros papás con sus invitados.",
    ],
    includes: [
      "Cobertura de la decoración, los juegos, los regalos y los invitados. Desde el paquete 2 se suma una sesión con los futuros papás.",
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "80,000₡",
        items: ["3 horas de cobertura.", "Media hora de sesión previa con los futuros papás.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        items: [
          "4 horas de cobertura.",
          "Sesión de 15 fotos con los futuros papás en el evento.",
          "Media hora de sesión previa con los futuros papás.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "140,000₡",
        items: [
          "4 horas de cobertura.",
          "Sesión de 15 fotos con los futuros papás en el evento.",
          "Media hora de sesión previa con los futuros papás.",
          "Todas las fotos editadas, en digital.",
          "Video resumen del baby shower (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
    images: [
      "https://i.ibb.co/k2Mw491x/image00010.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/TBP4LPYz/image00011.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/zWKZPHjZ/image00012.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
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
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "80,000₡",
        items: ["3 horas de cobertura.", "Media hora de sesión previa con los futuros papás.","Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "100,000₡",
        items: [
          "4 horas de cobertura.",
          "Media hora de sesión previa con los futuros papás.",
          "Sesión de 15 fotos con los futuros papás.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "140,000₡",
        items: [
          "4 horas de cobertura.",
          "Media hora de sesión previa con los futuros papás.",
          "Sesión de 15 fotos con los futuros papás.",
          "Todas las fotos editadas, en digital.",
          "Video resumen de la revelación (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
    images: [
      "https://i.ibb.co/TDKpdfr1/image00004.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/VcvvT88c/FB-IMG-1795991585487.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/SXBgYsqY/1001826549.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "primera-comunion",
    name: "Primera comunión",
    category: "Celebraciones",
    cover: "https://i.ibb.co/93VjR2n1/PCAlina1.webp",
    title: { lead: "Un día de fe", accent: "para recordar siempre." },
    intro: [
      "La primera comunión es un día muy especial para los niños y sus familias. Puedes contratar fotos para tu hijo o hija, para un grupo de familias o para toda la ceremonia.",
    ],
    includes: [
      "Retratos individuales y con la familia, y fotos durante la ceremonia según el paquete.",
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Individual",
        price: "30,000₡",
        items: [
          "Fotos de tu hijo o hija el día de la comunión.",
          "Retratos individuales y con la familia.",
          "15 fotografías editadas, en digital.",
        ],
      },
      {
        name: "Por grupo",
        price: "5,000₡",
        priceNote: "por niño",
        items: ["5 fotografías editadas de cada niño, en digital.", "Mínimo 6 niños."],
      },
      {
        name: "Ceremonia completa",
        price: "100,000₡",
        items: [
          "3 horas de cobertura.",
          "Fotos de todos los niños que comulgan durante la ceremonia.",
          "Todas las fotos editadas, en digital.",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia. A inicio de año la demanda es alta: reserva con anticipación.",
    images: [
      "https://i.ibb.co/PGHhqsvC/1001850574.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/CpLhGb9J/1001850589.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/39Sn6f98/PCAlina3.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
    {
    slug: "graduaciones",
    name: "Graduaciones",
    category: "Celebraciones",
    cover: "https://i.ibb.co/fzFYSr2m/FB-IMG-1795992475916.webp",
    title: { lead: "Inmortaliza tu", accent: "gran logro." },
    intro: [
      "La graduación marca el cierre de una etapa y el inicio de otra. Puedes contratar fotos para tu hijo o hija, para un grupo de estudiantes o para todo el acto de graduación.",
    ],
    includes: [
      "Fotos de cada estudiante en los momentos clave: la entrada, la entrega del título y con su familia, según el paquete.",
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Individual",
        price: "35,000₡",
        items: [
          "Fotos del estudiante durante el acto, incluida la entrega del título.",
          "Retratos individuales y con la familia.",
          "15 fotografías editadas, en digital.",
        ],
      },
      {
        name: "Por grupo",
        price: "5,000₡",
        priceNote: "por estudiante",
        items: [
          "5 fotografías editadas de cada estudiante, en digital: entrada, entrega del título y con su familia.",
          "Mínimo 7 estudiantes.",
        ],
      },
      {
        name: "Acto completo",
        price: "120,000₡",
        items: [
          "3 horas de cobertura.",
          "Fotos de todos los graduandos al recibir su título.",
          "Fotos generales del acto y de la sección o grupo.",
          "Todas las fotos editadas, en digital.",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia. En temporada de graduaciones la demanda es alta: reserva con anticipación.",
    images: [
      "https://i.ibb.co/cSVK1ZTD/image00001.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/84gVLZmT/image00002.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/35C6GpBD/image4-3.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "cenas",
    name: "Cenas de graduación",
    category: "Celebraciones",
    cover: "https://i.ibb.co/KpkpTBx5/1001914143.webp",
    title: { lead: "Capturamos tu cena de graduación", accent: "con estilo." },
    intro: [
      "La cena de graduación es la celebración de todo un año de esfuerzo. Capturamos la elegancia de la noche, los brindis y los momentos con los compañeros.",
    ],
    includes: [
      "Cobertura de la cena desde la llegada de los invitados hasta los brindis. Desde el paquete 2 se suma una hora de fotos individuales y familiares.",
      "Todas las fotografías pasan por edición y se entregan en digital, en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "100,000₡",
        items: ["3 horas de cobertura.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "150,000₡",
        items: [
          "4 horas de cobertura.",
          "Incluye 1 hora previa para fotos individuales y familiares en la recepción.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Paquete 3",
        price: "200,000₡",
        items: [
          "4 horas de cobertura.",
          "Incluye 1 hora previa para fotos individuales y familiares en la recepción.",
          "Todas las fotos editadas, en digital.",
          "Video resumen de la cena (aprox. 1 minuto).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "30,000₡",
    images: [
      "https://i.ibb.co/7tVr7Sqw/1001927022.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/k2Rg4ZMv/1001914230.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/8gxd78YZ/image00016.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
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
      "Playa, campo, montaña o el lugar que más te guste. Aprovechamos el entorno para lograr fotos frescas y naturales.",
    ],
    includes: [
      "Te ayudamos a elegir el lugar y la hora con mejor luz y te guiamos con las poses durante la sesión.",
      "Las fotos se entregan editadas y en alta resolución.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "20,000₡",
        items: ["1 hora de sesión.", "10 fotografías editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "30,000₡",
        items: ["1 hora de sesión.", "15 fotografías editadas, en digital."],
      },
      {
        name: "Paquete 3",
        price: "40,000₡",
        items: ["2 horas de sesión.", "25 fotografías editadas, en digital."],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/mrxvdB4B/1001267685.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/pBLY4dMm/Fio6.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/LDQcFnT6/May14.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "fotos-estudio",
    name: "Fotos tipo estudio",
    category: "Sesiones",
    cover: "https://i.ibb.co/rKKM89V8/Est10.webp",
    title: { lead: "Captura profesional", accent: "y elegante." },
    intro: [
      "Retratos con luz controlada y fondo limpio. Ideal para fotos personales, familiares o ejecutivas.",
    ],
    includes: [
      "Iluminación profesional y fondo blanco o negro a escoger con capacidad maxima para 5 personas. El estudio está ubicado en Santa Cruz, Guanacaste.",
      "Te guiamos con las poses para que las fotos se vean naturales.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "25,000₡",
        items: ["1 hora de sesión.", "10 fotografías editadas, en digital.", "Fondo blanco o negro."],
      },
      {
        name: "Paquete 2",
        price: "35,000₡",
        items: ["1 hora de sesión.", "15 fotografías editadas, en digital.", "Fondo blanco o negro."],
      },
      {
        name: "Paquete 3",
        price: "45,000₡",
        items: ["2 horas de sesión.", "25 fotografías editadas, en digital.", "Fondo blanco o negro."],
      },
    ],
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
        items: ["1 hora de sesión.", "10 fotografías editadas, en digital."],
        extras: [
          { label: "Con Santa", price: "35,000₡" },
          { label: "Con máquina de nieve", price: "40,000₡" },
        ],
      },
      {
        name: "Paquete 2",
        price: "40,000₡",
        priceNote: "Sesión básica",
        items: ["1 hora de sesión.", "15 fotografías editadas, en digital."],
        extras: [
          { label: "Con Santa", price: "45,000₡" },
          { label: "Con máquina de nieve", price: "50,000₡" },
        ],
      },
      {
        name: "Paquete 3",
        price: "50,000₡",
        priceNote: "Sesión básica",
        items: ["2 horas de sesión.", "25 fotografías editadas, en digital."],
        extras: [
          { label: "Con Santa", price: "55,000₡" },
          { label: "Con máquina de nieve", price: "60,000₡" },
        ],
      },
    ],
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
      "Trabajamos con organizaciones de certámenes como fotógrafo oficial: desde las sesiones previas de las candidatas hasta la gala final.",
    ],
    includes: [
      "Sesiones previas con todas las candidatas y cobertura de la gala, según el paquete.",
      "Fotos editadas y listas para redes sociales, prensa y material del certamen.",
    ],
    packages: [
      {
        name: "Gala final",
        price: "120,000₡",
        items: [
          "4 horas de cobertura.",
          "Fotos de todas las candidatas durante la gala.",
          "Entrega a la organización.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Fotógrafo oficial",
        price: "250,000₡",
        items: [
          "3 sesiones previas (por ejemplo: traje de baño, típico o vaquero y casual).",
          "Hasta 3 horas por sesión.",
          "Fotos oficiales individuales de cada candidata.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Fotógrafo oficial completo",
        price: "350,000₡",
        items: [
          "Las 3 sesiones previas del paquete anterior.",
          "Cobertura de la gala final (4 horas).",
          "Todas las fotos editadas, en digital.",
        ],
        extras: [{ label: "Con video resumen de la gala", price: "410,000₡" }],
      },
    ],
    note: "Precios para certámenes de hasta 15 candidatas; para más candidatas o sesiones adicionales, se cotiza aparte. Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
    images: [
      "https://i.ibb.co/RTdGv07D/1771909701228.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/qP5HwL3/image2-34.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/3YPJxhB8/1001811952-1.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "deportivas",
    name: "Fotos deportivas",
    category: "Cobertura de eventos",
    cover: "https://i.ibb.co/Y7KY29TX/FB-IMG-1795991597800.webp",
    title: { lead: "Captura la intensidad", accent: "del momento." },
    intro: [
      "En el deporte cada fracción de segundo cuenta. Capturamos la velocidad, la emoción y la entrega de cada atleta, en cualquier disciplina deportiva o artística.",
    ],
    includes: [
      "Cobertura de partidos, competencias, torneos y presentaciones.",
      "Fotos editadas, listas para compartir en redes.",
    ],
    packages: [
      {
        name: "Individual",
        price: "35,000₡",
        items: [
          "Hasta 2 horas de cobertura.",
          "Un atleta o artista.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Por jugador",
        price: "5,000₡",
        priceNote: "por jugador",
        items: [
          "Cobertura de un partido o presentación (hasta 2 horas).",
          "Fotos en acción de cada jugador.",
          "Mínimo 7 jugadores.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Equipo o grupo",
        price: "70,000₡",
        items: [
          "Hasta 2 horas de cobertura.",
          "Un equipo o grupo completo.",
          "Todas las fotos editadas, en digital.",
        ],
      },
      {
        name: "Evento completo",
        price: "100,000₡",
        items: [
          "Hasta 3 horas de cobertura.",
          "Torneo, competencia o festival artístico.",
          "Todas las fotos editadas, en digital.",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "20,000₡",
    images: [
      "https://i.ibb.co/Kz0bxytQ/1001827052.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/r8k26dw/1001821736.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/p5d7VVZ/1001821472.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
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
      "Cobertura del evento con la duración que elijas: 2, 3 o 4 horas.",
      "Fotos editadas, listas para prensa, redes sociales y el archivo de tu organización.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "60,000₡",
        items: ["2 horas de cobertura.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "85,000₡",
        items: ["3 horas de cobertura.", "Todas las fotos editadas, en digital."],
      },
      {
        name: "Paquete 3",
        price: "110,000₡",
        items: ["4 horas de cobertura.", "Todas las fotos editadas, en digital."],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    extraHour: "30,000₡",
    images: [
      "https://i.ibb.co/Vc6b6wpX/IMG-8681-01.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/fYhjyR7n/1001758840.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/27kzBvmG/IMG-9552-01.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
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
      "Ideal para tiendas, restaurantes, emprendimientos y servicios profesionales que necesitan contenido para redes sociales, su sitio web o publicidad.",
    ],
    includes: [
      "Sesión en tu local: espacios, productos, tu equipo y el proceso de tu servicio.",
      "Fotos y videos editados, listos para redes sociales, web y publicidad.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "30,000₡",
        items: ["1 hora de sesión.", "10 fotografías editadas, en digital."],
      },
      {
        name: "Paquete 2",
        price: "60,000₡",
        items: [
          "2 horas de sesión.",
          "15 fotografías editadas, en digital.",
          "1 video corto para redes (hasta 30 segundos y ta ayudamos con el guión).",
        ],
      },
      {
        name: "Paquete 3",
        price: "100,000₡",
        items: [
          "3 horas de sesión.",
          "25 fotografías editadas, en digital.",
          "2 videos cortos para redes (30 a 60 segundos y te ayudamos con el guión)."
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/jksj4hML/IMG-6910.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/NdRdVQ6c/IMG-9687.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/4wDkFbgQ/image00001-1.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
  {
    slug: "tomas-propiedades",
    name: "Tomas a propiedades",
    category: "Negocios",
    cover: "https://i.ibb.co/svTrJP4X/image00020.webp",
    title: { lead: "Fotografía profesional", accent: "para propiedades." },
    intro: [
      "Una buena presentación visual atrae compradores, inquilinos y huéspedes. Nos especializamos en tomas con drone que muestran la propiedad, su entorno y sus mejores ángulos.",
    ],
    includes: [
      "Fotos y video con drone, y fotos con cámara de interiores y exteriores según el paquete.",
      "Ideal para venta, alquiler, hoteles y alojamientos de Airbnb.",
    ],
    packages: [
      {
        name: "Paquete 1",
        price: "50,000₡",
        items: ["Hasta 1 hora de sesión.", "10 fotografías con drone, editadas."],
      },
      {
        name: "Paquete 2",
        price: "90,000₡",
        items: [
          "Hasta 2 horas de sesión.",
          "15 fotografías (drone y cámara), editadas.",
          "Video aéreo de la propiedad (30 a 40 segundos).",
        ],
      },
      {
        name: "Paquete 3",
        price: "130,000₡",
        items: [
          "Hasta 3 horas de sesión.",
          "25 fotografías de interiores y exteriores (drone y cámara), editadas.",
          "Video editado de la propiedad (1 a 2 minutos).",
        ],
      },
    ],
    note: "Precio válido en Santa Cruz centro. Para otras ubicaciones se suma un costo adicional según la distancia.",
    images: [
      "https://i.ibb.co/WNSPJhZh/FB-IMG-1795992180540.webp", // 1. Principal: HORIZONTAL (se recorta muy ancho, deja lo importante al centro)
      "https://i.ibb.co/93zXWfm9/image00017.webp", // 2. ¿Qué incluye?: VERTICAL 4:5
      "https://i.ibb.co/cSp9RM9Z/image00018.webp", // 3. Paquetes: VERTICAL 4:5 (en celular se ve horizontal, deja lo importante al centro)
    ],
  },
];

// Condiciones que se muestran en todos los servicios ("Antes de reservar")
export const bookingTerms: string[] = [
  "Reservas tu fecha con un adelanto del 50%, el 50% restante se paga al terminar el evento o la sesión.",
  "Todas las fotos pasan por edición y se entregan en digital, en un plazo de 3 a 7 días hábiles.",
  "Para cambiar la fecha o cancelar, avisa con al menos 15 días hábiles de anticipación. La nueva fecha se coordina según disponibilidad.",
  "Todos los precios incluyen IVA.",
];

export const servicePath = (s: Service) => `/services/${s.slug}`;

export const getService = (slug?: string) => services.find((s) => s.slug === slug);

export const getCategoryByName = (name: ServiceCategory) => serviceCategories.find((c) => c.name === name)!;

export const servicesIn = (name: ServiceCategory) => services.filter((s) => s.category === name);