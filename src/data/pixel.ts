// =====================================================================
// PIXEL: el asistente virtual de /desarrollo-web
// Todo lo que Pixel sabe vive aquí. No usa inteligencia artificial ni servidor:
// compara lo que escribe la persona con las palabras clave de cada respuesta
// (aunque tenga errores de ortografía) y contesta con la más parecida.
//
// Para agregar una respuesta, copia un bloque { ... } de "answers" y cambia:
//   - id: un nombre corto y único (sin espacios)
//   - question: la pregunta como se muestra en los botones de sugerencias
//   - keywords: palabras o frases que alguien usaría para preguntar eso.
//       Entre más variantes, mejor ("cuesta", "costo", "precio", "cobras"...).
//       No hace falta poner tildes ni mayúsculas.
//   - answer: la respuesta. Puedes usar varios párrafos separados con \n\n
//   - actions (opcional): botones debajo de la respuesta
//       "quote" = Cotizar mi proyecto · "whatsapp" = WhatsApp · "projects" = Ver proyectos
// =====================================================================

export type PixelAction = "quote" | "whatsapp" | "projects";

export type PixelAnswer = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  actions?: PixelAction[];
};

export const pixel = {
  name: "Pixel",
  greeting:
    "¡Hola! Soy Pixel, tu asistente virtual. ¿En qué te puedo ayudar? Pregúntame lo que quieras sobre páginas web, tiendas en línea o sistemas.",

  // Cuando no entiende la pregunta
  notUnderstood:
    "Mmm, no logré entender tu pregunta. Puedo ayudarte con dudas sobre páginas web, tiendas en línea y sistemas administrativos: precios, tiempos, pagos, dominio, soporte y más. ¿Lo intentas de otra forma?",
  // Si no entiende dos veces seguidas
  notUnderstoodAgain:
    "Parece que tu consulta necesita una respuesta más personalizada. Escríbenos por WhatsApp y Emmanuel te ayuda directamente.",
  // Cuando la pregunta se parece a varias respuestas
  didYouMean: "No estoy seguro de haberte entendido. ¿Te refieres a alguna de estas?",

  // Botones de preguntas rápidas que aparecen al inicio
  suggestions: ["precio", "tiempo", "pagos", "dominio-hosting", "editar-contenido", "proceso"],
};

export const answers: PixelAnswer[] = [
  // ── Conversación ─────────────────────────────────────────
  {
    id: "saludo",
    question: "Hola",
    keywords: [
      "hola",
      "buenas",
      "buenos dias",
      "buenas tardes",
      "buenas noches",
      "saludos",
      "hey",
      "que tal",
      "pura vida",
    ],
    answer: "¡Hola! 👋 Qué gusto saludarte. ¿Qué te gustaría saber sobre tu proyecto web?",
  },
  {
    id: "quien-eres",
    question: "¿Quién eres?",
    keywords: [
      "quien eres",
      "como te llamas",
      "tu nombre",
      "eres un robot",
      "eres humano",
      "pixel",
      "asistente",
      "bot",
    ],
    answer:
      "Soy Pixel, el asistente virtual de Pineda Photography. Respondo las dudas más comunes sobre desarrollo web. Si necesitas algo más específico, Emmanuel te atiende personalmente por WhatsApp.",
    actions: ["whatsapp"],
  },
  {
    id: "gracias",
    question: "Gracias",
    keywords: [
      "gracias",
      "muchas gracias",
      "excelente",
      "perfecto",
      "genial",
      "muy amable",
      "adios",
      "chao",
      "hasta luego",
      "listo",
    ],
    answer: "¡Con gusto! Cuando quieras empezar tu proyecto, aquí estoy. 😊",
    actions: ["quote"],
  },

  // ── Servicios ────────────────────────────────────────────
  {
    id: "incluido",
    question: "¿Qué incluye cada proyecto?",
    keywords: ["que incluye", "incluye", "incluido", "paquete", "que trae", "viene con", "beneficios", "ventajas"],
    answer:
      "Todos los proyectos incluyen:\n\n• Diseño a la medida, pensado para tu marca.\n• Que se vea bien en computadora, tableta y teléfono.\n• Optimización para aparecer en Google.\n• Dominio y hosting dentro del precio acordado.\n• Seguimiento durante los primeros 3 meses.",
    actions: ["quote"],
  },
  {
    id: "proyectos",
    question: "¿Tienen ejemplos de trabajos?",
    keywords: [
      "ejemplos",
      "trabajos",
      "proyectos realizados",
      "trabajos anteriores",
      "clientes anteriores",
      "muestras",
      "referencias",
      "experiencia",
    ],
    answer:
      "¡Sí! En la sección Trabajo realizado de esta página puedes ver algunos proyectos: una página web, un sistema administrativo y una tienda en línea. Y esta misma página también la diseñamos y programamos nosotros.",
    actions: ["projects"],
  },
  {
    id: "servicios",
    question: "¿Qué tipo de proyectos hacen?",
    keywords: [
      "que hacen",
      "que ofrecen",
      "servicios",
      "tipos de proyectos",
      "que puedes hacer",
      "desarrollo web",
      "programacion",
      "programador",
      "aplicacion",
      "app",
      "plataforma",
    ],
    answer:
      "Hacemos tres tipos de proyectos, todos a la medida:\n\n• Páginas web: para dar a conocer tu negocio.\n• Tiendas en línea: para vender tus productos con pagos en línea.\n• Sistemas administrativos: para manejar inventario, reservas, clientes, ventas y reportes.\n\nTodos se ven bien en computadora, tableta y teléfono.",
    actions: ["projects", "quote"],
  },
  {
    id: "pagina-web",
    question: "¿Qué incluye una página web?",
    keywords: [
      "pag",
      "restaurante",
      "hotel",
      "menu",
      "mi negocio",
      "pagina web",
      "sitio web",
      "pagina",
      "sitio",
      "web",
      "pagina informativa",
      "portafolio",
      "catalogo",
      "landing",
      "pagina para mi negocio",
    ],
    answer:
      "Una página web presenta tu negocio de forma clara y atractiva: quiénes son, qué ofrecen y cómo contactarlos. Puede ser un sitio informativo, un portafolio, un catálogo o una página para una promoción o evento.\n\nIncluye diseño a la medida, que se adapte a cualquier pantalla, optimización para Google, dominio y hosting.",
    actions: ["quote"],
  },
  {
    id: "tienda",
    question: "¿Cómo funciona una tienda en línea?",
    keywords: [
      "tienda en linea",
      "tienda virtual",
      "tienda",
      "ecommerce",
      "e-commerce",
      "vender en linea",
      "vender por internet",
      "carrito",
      "productos",
      "boutique",
      "ventas en linea",
    ],
    answer:
      "Con una tienda en línea publicas tus productos con fotos y precios, y tus clientes los eligen y pagan con tarjeta desde la misma página. El dinero llega directo a tu cuenta.\n\nEs ideal para boutiques, zapaterías y emprendimientos.",
    actions: ["quote"],
  },
  {
    id: "sistema",
    question: "¿Qué es un sistema administrativo?",
    keywords: [
      "sistema administrativo",
      "sistema",
      "inventario",
      "reservas",
      "citas",
      "clientes",
      "reportes",
      "control",
      "administrar",
      "punto de venta",
      "base de datos",
    ],
    answer:
      "Es una herramienta hecha a la medida para manejar el día a día de tu negocio desde cualquier lugar, sin hojas sueltas ni cuadernos: control de inventario, reservas y citas, registro de clientes, ventas y reportes.\n\nSe diseña según cómo trabaja tu negocio.",
    actions: ["quote"],
  },
  {
    id: "pagos-tienda",
    question: "¿Cómo funcionan los pagos en línea?",
    keywords: [
      "pagos en linea",
      "pagar con tarjeta",
      "tarjeta",
      "pasarela",
      "pasarela de pago",
      "cobrar en linea",
      "comision",
      "porcentaje",
      "como me pagan",
      "recibir pagos",
      "cobran comision",
    ],
    answer:
      "Conectamos tu tienda con una plataforma de pagos segura. Tus clientes pagan con tarjeta y el dinero llega a tu cuenta. La plataforma de pagos cobra un pequeño porcentaje por cada venta.",
    actions: ["quote"],
  },

  // ── Precio, pagos y tiempos ──────────────────────────────
  {
    id: "precio",
    question: "¿Cuánto cuesta?",
    keywords: [
      "cuanto cuesta",
      "precio",
      "precios",
      "costo",
      "cuanto cobras",
      "cuanto cobran",
      "cuanto vale",
      "tarifa",
      "presupuesto",
      "cotizacion",
      "cotizar",
      "barato",
      "caro",
    ],
    answer:
      "Cada proyecto es diferente, así que lo cotizamos según lo que necesitas. El precio que acordamos ya incluye dominio y hosting, así sabes desde el inicio cuánto vas a pagar.\n\nCuéntanos tu idea y te enviamos una cotización.",
    actions: ["quote", "whatsapp"],
  },
  {
    id: "pagos",
    question: "¿Cómo se paga el proyecto?",
    keywords: [
      "en partes",
      "pagar en partes",
      "plazos",
      "financiamiento",
      "adelanto",
      "anticipo",
      "como pago",
      "forma de pago",
      "formas de pago",
      "metodos de pago",
      "sinpe",
      "transferencia",
      "abono",
      "prima",
      "cuotas",
      "pagar",
    ],
    answer:
      "Trabajamos con un adelanto del 50 % para iniciar el proyecto. Los detalles del pago los coordinamos directamente contigo por WhatsApp.",
    actions: ["whatsapp"],
  },
  {
    id: "tiempo",
    question: "¿Cuánto tarda?",
    keywords: [
      "cuanto tarda",
      "cuanto dura",
      "tiempo",
      "dias",
      "semanas",
      "plazo",
      "entrega",
      "cuando esta lista",
      "rapido",
      "urgente",
      "demora",
    ],
    answer:
      "Desde 15 días hábiles, según el tamaño del proyecto. En la primera reunión te damos un tiempo estimado para el tuyo.",
    actions: ["quote"],
  },
  {
    id: "proceso",
    question: "¿Cómo es el proceso?",
    keywords: [
      "proceso",
      "pasos",
      "como trabajan",
      "como funciona",
      "metodologia",
      "como empezamos",
      "etapas",
      "prototipo",
    ],
    answer:
      "Son cuatro pasos:\n\n1. Reunión: conversamos sobre tu negocio y definimos lo que necesitas.\n2. Diseño: creamos un prototipo; lo revisas y lo ajustamos hasta que lo apruebes.\n3. Desarrollo: con tu visto bueno, construimos el sitio o sistema.\n4. Entrega y soporte: te lo entregamos funcionando y te acompañamos después.",
    actions: ["quote"],
  },
  {
    id: "empezar",
    question: "¿Cómo empiezo?",
    keywords: [
      "llamar",
      "me llaman",
      "me contactan",
      "mas informacion",
      "mandame info",
      "info",
      "como empiezo",
      "empezar",
      "iniciar",
      "contratar",
      "contacto",
      "contactar",
      "numero",
      "telefono",
      "whatsapp",
      "correo",
      "hablar con alguien",
      "me interesa",
    ],
    answer:
      "¡Genial! Puedes pedir tu cotización con el formulario o escribirnos por WhatsApp. Después coordinamos una reunión inicial para conocer tu proyecto.",
    actions: ["quote", "whatsapp"],
  },
  {
    id: "reuniones",
    question: "¿Las reuniones son presenciales o virtuales?",
    keywords: [
      "reunion",
      "reuniones",
      "virtual",
      "presencial",
      "videollamada",
      "zoom",
      "meet",
      "llamada",
      "en persona",
      "visita",
    ],
    answer:
      "Como prefieras: las reuniones pueden ser virtuales o presenciales. Si necesitas una reunión en persona, también la podemos coordinar.",
    actions: ["whatsapp"],
  },
  {
    id: "zona",
    question: "¿Trabajan con clientes de todo el país?",
    keywords: [
      "liberia",
      "nicoya",
      "santa cruz",
      "tamarindo",
      "cerca",
      "mi zona",
      "fuera del pais",
      "extranjero",
      "todo el pais",
      "donde estan",
      "ubicacion",
      "zona",
      "san jose",
      "guanacaste",
      "puntarenas",
      "alajuela",
      "heredia",
      "cartago",
      "limon",
      "otra provincia",
      "lejos",
    ],
    answer:
      "Sí, trabajamos con clientes de todo el país. Estamos en Santa Cruz, Guanacaste, y como las reuniones pueden ser virtuales, la distancia no es problema.",
    actions: ["quote"],
  },

  // ── Dominio, hosting y correos ───────────────────────────
  {
    id: "dominio-hosting",
    question: "¿Incluye dominio y hosting?",
    keywords: [
      "dominio",
      "hosting",
      "hospedaje",
      "servidor",
      "renovacion",
      "renovar",
      "anual",
      "cada año",
      "pago anual",
      "punto com",
      "cuanto cuesta renovar",
      "costo de renovacion",
      "precio del hosting",
      "precio del dominio",
      "dominio incluido",
      "incluye dominio",
      ".com",
      "publicar",
    ],
    answer:
      "Sí, el dominio y el hosting vienen incluidos en el precio que acordamos.\n\nEl costo de renovación depende del tipo de plataforma: una página web sencilla solo necesita dominio y un hosting básico, mientras que un sistema o tienda que guarda información necesita un hosting más robusto. Te lo explicamos claramente al cotizar.",
    actions: ["quote"],
  },
  {
    id: "dominio-propietario",
    question: "¿El dominio queda a mi nombre?",
    keywords: [
      "es mia",
      "es mio",
      "mia",
      "queda mia",
      "a mi nombre",
      "dueño",
      "propietario",
      "propiedad",
      "es mio",
      "me pertenece",
      "titular",
    ],
    answer: "Sí, el dominio queda a nombre del cliente. Es tuyo.",
  },
  {
    id: "correos",
    question: "¿Pueden crear correos con mi dominio?",
    keywords: [
      "correo",
      "correos",
      "email",
      "correo corporativo",
      "correo empresarial",
      "correo profesional",
      "gmail",
      "outlook",
    ],
    answer:
      "Sí. Podemos crear correos con tu dominio, por ejemplo info@tunegocio.com, para que tu negocio se vea más profesional.",
    actions: ["quote"],
  },

  // ── Diseño, contenido y funciones ────────────────────────
  {
    id: "responsive",
    question: "¿Se verá bien en el celular?",
    keywords: [
      "celular",
      "telefono",
      "movil",
      "tablet",
      "tableta",
      "responsive",
      "adaptable",
      "pantalla",
      "se adapta",
      "iphone",
      "android",
    ],
    answer:
      "Sí. Todos nuestros sitios y sistemas se adaptan a computadora, tableta y teléfono. Pruébalo con la pantalla de la portada de esta página.",
  },
  {
    id: "google",
    question: "¿Me ayudan a aparecer en Google?",
    keywords: [
      "google",
      "seo",
      "buscadores",
      "aparecer",
      "posicionamiento",
      "encontrar",
      "busquedas",
      "primeros lugares",
      "visibilidad",
    ],
    answer:
      "Sí. Preparamos tu sitio para que los buscadores lo encuentren y lo muestren a las personas que buscan lo que ofreces. Viene incluido en todos los proyectos.",
  },
  {
    id: "editar-contenido",
    question: "¿Puedo editar el contenido yo mismo?",
    keywords: [
      "editar",
      "modificar yo",
      "cambiar yo",
      "actualizar",
      "agregar productos",
      "panel",
      "administrador",
      "admin",
      "autoadministrable",
      "yo mismo",
    ],
    answer:
      "Depende del tipo de proyecto. Una página web sencilla no incluye panel de administración, así que los cambios los hacemos nosotros.\n\nLas plataformas más completas sí incluyen un panel para que puedas editar tus textos, fotos o productos cuando quieras.",
    actions: ["quote"],
  },
  {
    id: "roles",
    question: "¿Pueden entrar varias personas al sistema?",
    keywords: [
      "roles",
      "usuarios",
      "permisos",
      "empleados",
      "varias personas",
      "accesos",
      "cuentas",
      "contraseña",
      "login",
      "iniciar sesion",
    ],
    answer:
      "Sí. En las plataformas con panel de administración se pueden crear roles: por ejemplo, el dueño del negocio como administrador y otros usuarios con permisos limitados para sus colaboradores. Los roles se definen según lo que necesite tu negocio.",
    actions: ["quote"],
  },
  {
    id: "contenido",
    question: "¿Qué necesito entregar?",
    keywords: [
      "que necesito",
      "que tengo que enviar",
      "requisitos",
      "logo",
      "textos",
      "informacion",
      "material",
      "contenido",
      "imagenes",
    ],
    answer:
      "Tú nos das la información de tu negocio: textos, logo, fotos y videos. Si ya tienes fotos, envíalas con la mayor calidad posible para que se vean bien en la página.\n\nSi no las tienes, también podemos crearlas nosotros.",
  },
  {
    id: "fotos-videos",
    question: "¿También hacen las fotos y videos?",
    keywords: [
      "fotos",
      "fotografia",
      "videos",
      "sesion de fotos",
      "fotos de productos",
      "fotografo",
      "dron",
      "filmacion",
      "contenido visual",
    ],
    answer:
      "¡Claro! Además del sitio, podemos crear las fotos y videos de tus productos y tu marca, para que todo tenga la misma calidad.",
    actions: ["quote"],
  },
  {
    id: "idiomas",
    question: "¿Pueden hacer el sitio en dos idiomas?",
    keywords: [
      "idioma",
      "idiomas",
      "ingles",
      "bilingue",
      "dos idiomas",
      "traduccion",
      "traducir",
      "frances",
      "aleman",
      "english",
    ],
    answer: "Sí. Hacemos sitios en dos idiomas, e incluso en el idioma que necesites para tus clientes.",
    actions: ["quote"],
  },
  {
    id: "plantillas",
    question: "¿Usan WordPress o plantillas?",
    keywords: [
      "con que programan",
      "programan",
      "lenguaje de programacion",
      "wordpress",
      "wix",
      "shopify",
      "plantilla",
      "plantillas",
      "template",
      "tecnologia",
      "lenguaje",
      "con que lo hacen",
      "codigo",
    ],
    answer:
      "No trabajamos con WordPress ni con plantillas. Cada sitio se diseña y programa a la medida, pensado para tu marca.",
  },
  {
    id: "rediseno",
    question: "¿Pueden rediseñar mi página actual?",
    keywords: [
      "rediseño",
      "redisenar",
      "rediseñar",
      "ya tengo pagina",
      "mejorar mi pagina",
      "actualizar mi pagina",
      "pagina vieja",
      "renovar mi sitio",
      "migrar",
    ],
    answer:
      "Depende de dos cosas: que tengamos acceso al código fuente y de la tecnología con la que se hizo tu página actual. Por ejemplo, actualmente no trabajamos con WordPress.\n\nEscríbenos con el enlace de tu página y lo revisamos.",
    actions: ["whatsapp"],
  },
  {
    id: "facturacion",
    question: "¿Incluye facturación electrónica?",
    keywords: ["factura", "facturacion", "facturacion electronica", "hacienda", "comprobante", "impuestos", "iva"],
    answer: "No. Nuestros sistemas no incluyen facturación electrónica de Hacienda.",
  },

  // ── Después de la entrega ────────────────────────────────
  {
    id: "soporte",
    question: "¿Qué soporte ofrecen?",
    keywords: [
      "soporte",
      "mantenimiento",
      "seguimiento",
      "garantia",
      "ayuda",
      "si algo falla",
      "errores",
      "problemas",
      "despues de entregar",
      "mensual",
    ],
    answer:
      "Incluimos seguimiento durante los primeros 3 meses después de publicar tu sitio, que es cuando pueden surgir ajustes al ser una plataforma nueva.\n\nDespués de ese tiempo, cada modificación se consulta directamente con Emmanuel.",
    actions: ["whatsapp"],
  },
  {
    id: "cambios",
    question: "¿Puedo pedir cambios después de la entrega?",
    keywords: [
      "revisiones",
      "rondas",
      "cuantos cambios",
      "revisiones del diseno",
      "si no me gusta",
      "cambios",
      "cambiar",
      "modificacion",
      "modificaciones",
      "agregar algo",
      "ajustes",
      "despues",
      "costo de cambios",
      "nueva seccion",
    ],
    answer:
      "Sí. Durante el diseño ajustamos el prototipo hasta que lo apruebes.\n\nDespués de la entrega, cada cambio tiene un costo que depende de lo que necesites, porque puede ser algo muy pequeño o algo grande. Escríbenos y te decimos cuánto sería.",
    actions: ["whatsapp"],
  },
];