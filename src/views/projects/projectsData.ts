// Every text field is a { es, en } pair, picked with t() from useLang().
// `film` marks the flagship projects told as a cinematic scroll story at the top
// of /proyectos; the rest appear in the grid below.

const HM = '/assets/projects/hatomaster';
const KV = '/assets/projects/karinov';
const SB = '/assets/projects/sabores';

import type { Pair, Text } from '../../i18n/lang';

export interface Film {
  desktop: string[];
  mobile: string[];
  /** Which desktop / phone image each chapter shows (defaults to matching order) */
  deskFor?: number[];
  phoneFor?: number[];
  chapters: { title: Text; text: Text }[];
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  category: string;
  status: 'live' | 'dev' | 'done';
  accent: string;
  launch: Text;
  client: string;
  url?: Text;
  tagline?: Text;
  shortDescription: Text;
  longDescription: Text;
  partnership?: Text;
  technologies: Text[];
  challenge: Text;
  solution: Text;
  impact: Text;
  images: string[];
  videos: string[];
  demoUrl?: string;
  repoUrl?: string;
  server?: boolean;
  film?: Film;
}

export type FeaturedProject = Project & { film: Film };

export const STATUS: Record<Project['status'], Pair> = {
  live: { es: 'Negocio activo', en: 'Live business' },
  dev: { es: 'En desarrollo', en: 'In development' },
  done: { es: 'Completado', en: 'Completed' },
};

export const projectsData: Project[] = [
  {
    id: 4,
    slug: 'hatomaster',
    name: 'HatoMaster',
    category: 'SaaS',
    status: 'dev',
    accent: '#10b981',
    launch: { es: 'Lanzamiento: enero 2027', en: 'Launch: January 2027' },
    client: 'HatoMaster',
    url: 'app.hatomaster.online',
    tagline: { es: 'Pensado en el campo, para el campo.', en: 'Designed in the field, for the field.' },
    shortDescription: {
      es: 'Gestión ganadera diseñada para las necesidades reales del productor nicaragüense y probada en fincas: leche, alimentación, salud, costos y contabilidad, incluso sin internet. Lanzamiento en enero de 2027.',
      en: 'Livestock management designed for the real needs of Nicaraguan farmers and tested on real farms: milk, feeding, health, costs and accounting, even offline. Launching January 2027.',
    },
    longDescription: {
      es: 'HatoMaster no nació en una oficina: lo diseñamos junto a ganaderos nicaragüenses, recorriendo fincas y corrales para entender cómo se trabaja de verdad, con poca señal, jornadas largas y cuentas que tienen que cuadrar. Cada pantalla responde a una necesidad real del productor y se ha probado en el campo antes de llegar a la versión final. Es una plataforma SaaS que funciona incluso sin conexión a internet y sincroniza sola cuando vuelve la señal. Lleva el registro de cada animal, la producción de leche por semana y por mes, las raciones y el inventario de la bodega, la salud y la reproducción, los gastos y la contabilidad completa de la finca, con estados de resultados y reportes en PDF. Incluye a Brisa, una asistente a la que el productor le puede preguntar por cualquier animal. El lanzamiento oficial será en enero de 2027.',
      en: 'HatoMaster was not born in an office: we designed it alongside Nicaraguan cattle farmers, visiting farms and corrals to understand how the work is really done, with weak signal, long days and books that have to balance. Every screen answers a real need of the farmer and has been tested in the field before reaching its final version. It is a SaaS platform that works even without an internet connection and syncs on its own when the signal returns. It tracks every animal, weekly and monthly milk production, feed rations and warehouse stock, health and breeding, expenses and the farm’s full accounting, with income statements and PDF reports. It includes Brisa, an assistant the farmer can ask about any animal. The official launch is January 2027.',
    },
    partnership: {
      es: 'CodeTree es parte de HatoMaster. Todo el desarrollo, la guía técnica y la logística del proyecto vienen de nuestro equipo.',
      en: 'CodeTree is part of HatoMaster. All of the project’s development, technical guidance and logistics come from our team.',
    },
    technologies: ['Django', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'TailwindCSS', 'PWA'],
    challenge: {
      es: 'Crear una herramienta que el ganadero nicaragüense de verdad use: sencilla, en su lenguaje y capaz de trabajar todo el día en una finca sin señal sin perder un solo registro.',
      en: 'Building a tool Nicaraguan farmers will actually use: simple, in their own language, and able to work all day on a farm with no signal without losing a single record.',
    },
    solution: {
      es: 'Visitas al campo, pruebas con productores y ajustes constantes, sobre una aplicación web progresiva con almacenamiento local y una cola de sincronización que envía los cambios en cuanto hay conexión.',
      en: 'Field visits, testing with farmers and constant adjustments, on top of a progressive web app with local storage and a sync queue that sends changes as soon as there is a connection.',
    },
    impact: {
      es: 'El productor ve en minutos cuánto produce, cuánto gasta y cuánto gana cada semana.',
      en: 'Farmers see in minutes how much they produce, spend and earn each week.',
    },
    images: [
      `${HM}/leche-semana.webp`,
      `${HM}/campo-toro.webp`,
      `${HM}/equipo-hackathon.webp`,
      `${HM}/campo-corral.webp`,
      `${HM}/campo-camino.webp`,
      `${HM}/leche-graficos.webp`,
      `${HM}/alimentacion.webp`,
      `${HM}/contabilidad.webp`,
      `${HM}/movil-animal.webp`,
      `${HM}/movil-costos.webp`,
      `${HM}/movil-mas.webp`,
      `${HM}/feria30.webp`,
      `${HM}/las_cabras.webp`,
      `${HM}/3er_lugar.webp`,
      `${HM}/inventory.webp`,
      `${HM}/daily-milk.webp`,
    ],
    videos: [],
    demoUrl: 'https://www.hatomaster.online/',
    film: {
      desktop: [`${HM}/leche-semana.webp`, `${HM}/alimentacion.webp`, `${HM}/contabilidad.webp`, `${HM}/campo-toro.webp`, `${HM}/equipo-hackathon.webp`],
      mobile: [`${HM}/movil-animal.webp`, `${HM}/movil-costos.webp`, `${HM}/movil-mas.webp`, `${HM}/campo-corral.webp`, `${HM}/campo-camino.webp`],
      deskFor: [0, 1, 2, 2, 3, 4], // which desktop screen each chapter shows
      phoneFor: [0, 1, 2, 0, 3, 4], // which phone screen each chapter shows
      chapters: [
        {
          title: { es: 'Cada litro, contado', en: 'Every litre, counted' },
          text: {
            es: 'Producción de leche por día, semana y mes, con su valor en córdobas y gráficas de tendencia.',
            en: 'Milk production by day, week and month, with its value and trend charts.',
          },
        },
        {
          title: { es: 'La bodega bajo control', en: 'The feed store under control' },
          text: {
            es: 'Raciones del día, comidas pendientes y existencias de concentrado y melaza en bodega.',
            en: 'Today’s rations, pending feedings and stock of concentrate and molasses in the store.',
          },
        },
        {
          title: { es: 'Las cuentas claras', en: 'Clear books' },
          text: {
            es: 'Ingresos, costos y contabilidad completa: estado de resultados, libro diario, balance y flujo de caja.',
            en: 'Income, costs and full accounting: income statement, journal, balance sheet and cash flow.',
          },
        },
        {
          title: { es: 'El hato en tu bolsillo', en: 'The herd in your pocket' },
          text: {
            es: 'Ficha de cada animal, vacunas y enfermedades desde el teléfono, y Brisa para responder tus preguntas.',
            en: 'Each animal’s record, vaccines and illnesses from the phone, and Brisa to answer your questions.',
          },
        },
        {
          title: { es: 'Diseñado en el campo', en: 'Designed in the field' },
          text: {
            es: 'Recorrimos fincas y corrales junto a ganaderos nicaragüenses. Cada función responde a una necesidad real del productor, no a una suposición.',
            en: 'We walked farms and corrals alongside Nicaraguan cattle farmers. Every feature answers a real need of the farmer, not a guess.',
          },
        },
        {
          title: { es: 'Probado antes de lanzarse', en: 'Tested before launch' },
          text: {
            es: 'Probado con productores y presentado en Hackathon Nicaragua. Lo afinamos con cada prueba para llegar sólido al lanzamiento de enero de 2027.',
            en: 'Tested with farmers and presented at Hackathon Nicaragua. We refine it with every test so it arrives solid at its January 2027 launch.',
          },
        },
      ],
    },
  },
  {
    id: 9,
    slug: 'karinov',
    name: 'Karinov',
    category: 'SaaS',
    status: 'dev',
    accent: '#3b82f6',
    launch: { es: 'Lanzamiento: 2.º–3.er trimestre de 2027', en: 'Launch: Q2–Q3 2027' },
    client: 'Karinov',
    url: { es: 'App web y móvil', en: 'Web and mobile app' },
    tagline: { es: 'Tu turno, sin espera.', en: 'Your turn, no waiting.' },
    shortDescription: {
      es: 'Citas en línea para barberías, salones de uñas, spas y cualquier negocio que trabaje por turnos. En desarrollo; lanzamiento entre el segundo y tercer trimestre de 2027.',
      en: 'Online booking for barbershops, nail salons, spas and any business that works by appointment. In development; launching in Q2–Q3 2027.',
    },
    longDescription: {
      es: 'Karinov es una plataforma de citas para negocios que atienden por turnos: barberías, salones de belleza, nail bars, estudios de cejas y pestañas, spas y muchos más. El cliente encuentra el negocio, elige el servicio, el profesional, el día y la hora, o se une a la fila virtual y ve su turno en vivo. El negocio maneja su agenda, su equipo, las comisiones y los ingresos desde el teléfono, y un panel web de administración controla negocios, planes, suscripciones y auditoría. Está en desarrollo y se lanzará entre el segundo y el tercer trimestre de 2027.',
      en: 'Karinov is a booking platform for businesses that work by appointment: barbershops, beauty salons, nail bars, brow and lash studios, spas and many more. Customers find the business and choose the service, the professional, the day and the time, or join the virtual queue and watch their turn live. The business runs its schedule, team, commissions and income from the phone, and a web admin panel manages businesses, plans, subscriptions and audits. It is in development and will launch in Q2–Q3 2027.',
    },
    technologies: [],
    challenge: {
      es: 'Sacar a los negocios del cuaderno y de las llamadas sin complicarle la vida a nadie.',
      en: 'Moving businesses off the paper notebook and the phone calls without making anyone’s life harder.',
    },
    solution: {
      es: 'Reservas en segundos para el cliente, fila virtual para quien llega sin cita y un panel simple para el dueño y su equipo.',
      en: 'Booking in seconds for customers, a virtual queue for walk-ins and a simple panel for the owner and the team.',
    },
    impact: {
      es: 'Menos clientes que no llegan, menos espera en el local y el dinero del día claro para cada profesional.',
      en: 'Fewer no-shows, less waiting in the shop and each professional’s earnings clear every day.',
    },
    images: [
      `${KV}/web-landing.webp`,
      `${KV}/movil-inicio.webp`,
      `${KV}/movil-explorar.webp`,
      `${KV}/movil-negocio.webp`,
      `${KV}/movil-reservar.webp`,
      `${KV}/movil-fila-virtual.webp`,
      `${KV}/movil-mis-citas.webp`,
      `${KV}/movil-resumen.webp`,
      `${KV}/movil-agenda.webp`,
      `${KV}/movil-ingresos.webp`,
      `${KV}/movil-fila-del-dia.webp`,
      `${KV}/movil-comisiones.webp`,
      `${KV}/web-admin-resumen.webp`,
      `${KV}/web-admin-negocios.webp`,
    ],
    videos: [],
    film: {
      desktop: [`${KV}/web-landing.webp`, `${KV}/web-admin-resumen.webp`, `${KV}/web-admin-negocios.webp`],
      mobile: [
        `${KV}/movil-reservar.webp`,
        `${KV}/movil-fila-virtual.webp`,
        `${KV}/movil-agenda.webp`,
        `${KV}/movil-ingresos.webp`,
      ],
      chapters: [
        {
          title: { es: 'Reserva en segundos', en: 'Book in seconds' },
          text: {
            es: 'El cliente elige negocio, servicio, profesional, día y hora. Sin llamadas ni mensajes.',
            en: 'Customers pick the business, service, professional, day and time. No calls, no messages.',
          },
        },
        {
          title: { es: 'Fila virtual', en: 'Virtual queue' },
          text: {
            es: 'Quien llega sin cita se une a la fila desde la app y ve su turno en vivo.',
            en: 'Walk-ins join the queue from the app and watch their turn live.',
          },
        },
        {
          title: { es: 'La agenda del negocio', en: 'The business schedule' },
          text: {
            es: 'Día, semana y mes; iniciar atención, marcar no-show, reprogramar o cobrar anticipos.',
            en: 'Day, week and month views; start a service, mark no-shows, reschedule or take deposits.',
          },
        },
        {
          title: { es: 'Barberías, uñas, spas y más', en: 'Barbershops, nails, spas and more' },
          text: {
            es: 'Equipo, comisiones e ingresos por profesional, con plantillas para cada tipo de negocio.',
            en: 'Team, commissions and income per professional, with templates for every kind of business.',
          },
        },
      ],
    },
  },
  {
    id: 10,
    slug: 'sabores',
    name: 'Sabores del Cielo',
    category: 'Web',
    status: 'live',
    accent: '#f59e0b',
    launch: { es: 'En producción · cliente activo', en: 'In production · active client' },
    client: 'Sabores del Cielo',
    url: 'saboresdelcielo.org',
    demoUrl: 'https://saboresdelcielo.org/',
    tagline: { es: 'Del fogón a tu puerta.', en: 'From the stove to your door.' },
    shortDescription: {
      es: 'Trabajamos con Sabores del Cielo, un negocio activo de comida: catálogo, pedidos, entregas y panel de logística, en un servidor propio con Docker y Ubuntu.',
      en: 'We work with Sabores del Cielo, a live food business: catalogue, orders, delivery and a logistics panel, running on its own server with Docker and Ubuntu.',
    },
    longDescription: {
      es: 'Sabores del Cielo es un negocio activo con el que trabajamos día a día. Sus clientes piden desde el teléfono: ven el catálogo, agregan extras, eligen fecha y hora de entrega, confirman el pedido, descargan su comprobante y siguen el estado hasta que llega. Los repartidores toman los pedidos disponibles, salen a entregar con llamada, WhatsApp y mapa a un toque, y el cliente los califica al final. El negocio administra el catálogo, los clientes y la logística desde un panel web con ventas del día, ticket promedio y métodos de pago. Creamos su propio servidor: Ubuntu Server con los servicios en contenedores Docker, sin depender de un hosting compartido.',
      en: 'Sabores del Cielo is a live business we work with every day. Its customers order from their phones: they browse the catalogue, add extras, choose the delivery date and time, confirm the order, download their receipt and follow its status until it arrives. Couriers take the available orders and head out with call, WhatsApp and map one tap away, and the customer rates them at the end. The business manages the catalogue, customers and logistics from a web panel with daily sales, average ticket and payment methods. We built their own server: Ubuntu Server with the services in Docker containers, without depending on shared hosting.',
    },
    technologies: ['Docker', 'Ubuntu Server', { es: 'Aplicación web', en: 'Web app' }, { es: 'App móvil', en: 'Mobile app' }],
    challenge: {
      es: 'Ordenar pedidos que llegaban por mensajes sueltos y coordinar entregas sin perder ninguno.',
      en: 'Organising orders that arrived as scattered messages and coordinating deliveries without losing any.',
    },
    solution: {
      es: 'Una app de pedidos con horarios de entrega, un flujo para repartidores y un panel de logística, todo en un servidor propio con Docker sobre Ubuntu.',
      en: 'An ordering app with delivery slots, a courier flow and a logistics panel, all on a dedicated server with Docker on Ubuntu.',
    },
    impact: {
      es: 'Cada pedido tiene número, comprobante y estado, y el negocio ve sus ventas del día en un solo lugar.',
      en: 'Every order has a number, a receipt and a status, and the business sees the day’s sales in one place.',
    },
    images: [
      `${SB}/web-catalogo.webp`,
      `${SB}/web-logistica.webp`,
      `${SB}/web-dashboard.webp`,
      `${SB}/movil-catalogo.webp`,
      `${SB}/movil-producto.webp`,
      `${SB}/movil-carrito.webp`,
      `${SB}/movil-horario.webp`,
      `${SB}/movil-pedido-recibido.webp`,
      `${SB}/movil-seguimiento.webp`,
      `${SB}/movil-disponibles.webp`,
      `${SB}/movil-logistica.webp`,
    ],
    videos: [],
    server: true,
    film: {
      desktop: [`${SB}/web-catalogo.webp`, `${SB}/web-logistica.webp`, `${SB}/web-dashboard.webp`],
      mobile: [
        `${SB}/movil-producto.webp`,
        `${SB}/movil-horario.webp`,
        `${SB}/movil-seguimiento.webp`,
        `${SB}/movil-disponibles.webp`,
      ],
      chapters: [
        {
          title: { es: 'Pedir es fácil', en: 'Ordering is easy' },
          text: {
            es: 'Catálogo con fotos y extras, carrito, fecha y hora de entrega y comprobante descargable.',
            en: 'Catalogue with photos and extras, cart, delivery date and time and a downloadable receipt.',
          },
        },
        {
          title: { es: 'Entregas coordinadas', en: 'Coordinated delivery' },
          text: {
            es: 'Los repartidores toman pedidos, salen a entregar y el cliente sigue cada paso y los califica.',
            en: 'Couriers take orders and head out; customers follow every step and rate them.',
          },
        },
        {
          title: { es: 'El negocio a la vista', en: 'The business at a glance' },
          text: {
            es: 'Panel de logística con ventas del día, ticket promedio, clientes y métodos de pago.',
            en: 'Logistics panel with daily sales, average ticket, customers and payment methods.',
          },
        },
        {
          title: { es: 'Su propio servidor', en: 'Their own server' },
          text: {
            es: 'Creamos su servidor con Ubuntu Server y Docker: cada servicio en su contenedor, fácil de actualizar.',
            en: 'We built their server with Ubuntu Server and Docker: every service in its own container, easy to update.',
          },
        },
      ],
    },
  },
  {
    id: 5,
    slug: 'sign-bridge',
    name: 'SignBridge',
    category: 'AI/ML',
    status: 'dev',
    accent: '#8b5cf6',
    launch: { es: 'Estimado: octubre 2027', en: 'Estimated: October 2027' },
    client: 'Inclusify Foundation',
    url: { es: 'Demo en vivo · IA + visión por computadora', en: 'Live demo · AI + computer vision' },
    tagline: { es: 'Inteligencia artificial que escucha con los ojos.', en: 'Artificial intelligence that listens with its eyes.' },
    shortDescription: {
      es: 'IA que funciona: traductor bidireccional de lenguaje de señas con visión por computadora, ya presentado en vivo.',
      en: 'AI that works: a two-way sign-language translator with computer vision, already demonstrated live.',
    },
    longDescription: {
      es: 'SignBridge es un sistema de inteligencia artificial que permite la comunicación en ambos sentidos entre personas oyentes y personas sordas. Usa aprendizaje automático y visión por computadora para detectar e interpretar el lenguaje de señas en tiempo real, y ya se ha presentado en demostraciones en vivo.',
      en: 'SignBridge is an artificial-intelligence system that enables two-way communication between hearing and deaf people. It uses machine learning and computer vision to detect and interpret sign language in real time, and it has already been shown in live demonstrations.',
    },
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'Flask', 'React'],
    challenge: {
      es: 'Reconocer señas complejas con precisión a pesar de las diferencias entre personas.',
      en: 'Recognising complex signs accurately despite differences between people.',
    },
    solution: {
      es: 'Entrenamiento con un conjunto de datos diverso y puntos de referencia de las manos con MediaPipe.',
      en: 'Training on a diverse dataset and hand landmarks with MediaPipe.',
    },
    impact: {
      es: 'Potencial de inclusión para más de 466 millones de personas con pérdida auditiva.',
      en: 'Inclusion potential for more than 466 million people with hearing loss.',
    },
    images: [
      '/assets/projects/sign_bridge/demo-presentation.webp',
      '/assets/projects/sign_bridge/presentation.webp',
      '/assets/projects/sign_bridge/img2.webp',
      '/assets/projects/sign_bridge/img3.webp',
    ],
    videos: [],
    film: {
      desktop: [
        '/assets/projects/sign_bridge/demo-presentation.webp',
        '/assets/projects/sign_bridge/img2.webp',
        '/assets/projects/sign_bridge/presentation.webp',
        '/assets/projects/sign_bridge/img3.webp',
      ],
      mobile: [],
      chapters: [
        {
          title: { es: 'IA que ya funciona', en: 'AI that already works' },
          text: {
            es: 'No es un concepto: SignBridge se ha presentado en vivo, traduciendo señas frente al público en tiempo real.',
            en: 'Not a concept: SignBridge has been shown live, translating signs in front of an audience in real time.',
          },
        },
        {
          title: { es: 'Visión por computadora', en: 'Computer vision' },
          text: {
            es: 'La cámara detecta las manos y sus puntos de referencia con MediaPipe y OpenCV, cuadro por cuadro.',
            en: 'The camera detects hands and their landmarks with MediaPipe and OpenCV, frame by frame.',
          },
        },
        {
          title: { es: 'Señas convertidas en texto', en: 'Signs turned into text' },
          text: {
            es: 'Un modelo entrenado con TensorFlow interpreta cada seña y la muestra como texto para quien escucha.',
            en: 'A model trained with TensorFlow interprets each sign and shows it as text for the hearing person.',
          },
        },
        {
          title: { es: 'Comunicación en ambos sentidos', en: 'Two-way communication' },
          text: {
            es: 'Personas sordas y oyentes conversan sin intérprete. La misma tecnología sirve para tu negocio: IA aplicada a problemas reales.',
            en: 'Deaf and hearing people talk without an interpreter. The same technology can serve your business: AI applied to real problems.',
          },
        },
      ],
    },
  },
  {
    id: 6,
    slug: 'negocio-plus',
    name: 'Negocio+',
    category: 'Desktop',
    status: 'done',
    accent: '#06b6d4',
    launch: { es: 'Entregado · marzo 2024', en: 'Delivered · March 2024' },
    client: 'PYME Solutions',
    url: { es: 'Aplicación de escritorio · Windows', en: 'Desktop application · Windows' },
    tagline: { es: 'Tu tienda, bajo control.', en: 'Your store, under control.' },
    shortDescription: {
      es: 'Sistema integral de gestión empresarial para PYMES.',
      en: 'All-in-one business management system for small businesses.',
    },
    longDescription: {
      es: 'Negocio+ es una aplicación de escritorio en C# que gestiona inventario, ventas, proveedores y contabilidad, con tableros interactivos. Avisa cuando el stock está bajo, descuenta el inventario automáticamente y genera facturas digitales.',
      en: 'Negocio+ is a C# desktop application that manages inventory, sales, suppliers and accounting, with interactive dashboards. It warns when stock runs low, deducts inventory automatically and generates digital invoices.',
    },
    technologies: ['C#', '.NET 6', 'SQL Server', 'Entity Framework', 'WinForms', 'DevExpress'],
    challenge: {
      es: 'Mantener el sistema rápido con grandes volúmenes de datos.',
      en: 'Keeping the system fast with large volumes of data.',
    },
    solution: {
      es: 'Consultas SQL optimizadas y caché en memoria.',
      en: 'Optimised SQL queries and in-memory caching.',
    },
    impact: {
      es: 'Reducción del 50 % en el tiempo de gestión administrativa.',
      en: '50% less time spent on administrative work.',
    },
    images: [
      '/assets/projects/negocio+/graph.webp',
      '/assets/projects/negocio+/stock_validation.webp',
      '/assets/projects/negocio+/sells.webp',
      '/assets/projects/negocio+/orders.webp',
    ],
    videos: [],
    film: {
      desktop: [
        '/assets/projects/negocio+/sells.webp',
        '/assets/projects/negocio+/stock_validation.webp',
        '/assets/projects/negocio+/orders.webp',
        '/assets/projects/negocio+/graph.webp',
      ],
      mobile: [],
      chapters: [
        {
          title: { es: 'Vender en segundos', en: 'Sell in seconds' },
          text: {
            es: 'Carrito de venta con IVA, descuentos y precio final calculados al instante. Venta de contado, a crédito o proforma.',
            en: 'A sales cart with tax, discounts and final price worked out instantly. Cash sales, credit sales or quotes.',
          },
        },
        {
          title: { es: 'Nunca vendes lo que no tienes', en: 'Never sell what you don’t have' },
          text: {
            es: 'El sistema revisa las existencias antes de cada venta, avisa cuando el stock no alcanza y descuenta el inventario solo.',
            en: 'The system checks stock before every sale, warns when there isn’t enough and deducts inventory on its own.',
          },
        },
        {
          title: { es: 'Pedidos y proveedores', en: 'Orders and suppliers' },
          text: {
            es: 'Historial de pedidos por proveedor, umbral de stock mínimo y órdenes de compra en PDF con un clic.',
            en: 'Order history by supplier, a minimum stock threshold and purchase orders as PDF in one click.',
          },
        },
        {
          title: { es: 'Reportes que deciden', en: 'Reports that drive decisions' },
          text: {
            es: 'Productos más y menos vendidos, rentabilidad y ventas en el tiempo, para saber qué comprar y qué promover.',
            en: 'Best and worst sellers, profitability and sales over time, so you know what to buy and what to promote.',
          },
        },
      ],
    },
  },
  {
    id: 8,
    slug: 'la-cosecha',
    name: 'La Cosecha',
    category: 'Web',
    status: 'done',
    accent: '#22c55e',
    launch: { es: 'En línea desde 2026', en: 'Live since 2026' },
    client: 'Comunidad Evangélica La Cosecha',
    url: 'comunidadlacosecha.com',
    tagline: { es: 'Sitios web que trabajan por ti.', en: 'Websites that work for you.' },
    shortDescription: {
      es: 'Sitio web profesional con panel administrativo propio y métricas de visitas. Así construimos sitios para negocios, organizaciones e iglesias.',
      en: 'A professional website with its own admin panel and visitor metrics. This is how we build sites for businesses, organisations and churches.',
    },
    longDescription: {
      es: 'Sitio web institucional para la Comunidad Evangélica La Cosecha (Asambleas de Dios). Presenta la identidad de la iglesia, sus ministerios, células, horarios de culto con agenda semanal dinámica, eventos, prédicas, peticiones de oración y ubicación, con acceso directo a WhatsApp y redes sociales. Incluye un panel administrativo donde la iglesia actualiza su información cuando quiere —horarios, ministerios, células, eventos, anuncios, galería y prédicas— y ve métricas de visitantes, páginas más visitadas y clics en WhatsApp, mapa y redes. Es el mismo tipo de sitio que creamos para negocios y organizaciones.',
      en: 'Institutional website for the La Cosecha Evangelical Community (Assemblies of God). It presents the church’s identity, ministries, small groups, service times with a dynamic weekly schedule, events, sermons, prayer requests and location, with direct access to WhatsApp and social media. It includes an admin panel where the church updates its information whenever it wants —service times, ministries, small groups, events, announcements, gallery and sermons— and sees visitor metrics, the most visited pages and clicks on WhatsApp, the map and social media. It is the same kind of site we build for businesses and organisations.',
    },
    technologies: ['Astro', 'JavaScript', 'CSS', 'SEO / Open Graph', { es: 'Panel administrativo', en: 'Admin panel' }, { es: 'Diseño responsive', en: 'Responsive design' }],
    challenge: {
      es: 'Que cualquier visitante encuentre horarios, ubicación y contacto en segundos desde su teléfono.',
      en: 'Letting any visitor find service times, location and contact in seconds from their phone.',
    },
    solution: {
      es: 'Sitio estático rápido con Astro, agenda semanal que resalta la reunión del día y accesos directos a WhatsApp, mapa y redes.',
      en: 'A fast static Astro site, a weekly schedule that highlights today’s meeting and shortcuts to WhatsApp, the map and social media.',
    },
    impact: {
      es: 'Presencia digital profesional que facilita que nuevas familias conozcan y visiten la iglesia.',
      en: 'A professional online presence that makes it easier for new families to find and visit the church.',
    },
    images: [
      '/assets/projects/la_cosecha/predica-principal.webp',
      '/assets/projects/la_cosecha/desktop.webp',
      '/assets/projects/la_cosecha/predica-escenario.webp',
      '/assets/projects/la_cosecha/admin-metricas.webp',
      '/assets/projects/la_cosecha/mobile.webp',
      '/assets/projects/la_cosecha/predica-mensaje.webp',
      '/assets/projects/la_cosecha/predica-atril.webp',
      '/assets/projects/la_cosecha/predica-lectura.webp',
    ],
    videos: [],
    demoUrl: 'https://www.comunidadlacosecha.com/',
    film: {
      desktop: [
        '/assets/projects/la_cosecha/predica-principal-web.webp',
        '/assets/projects/la_cosecha/desktop.webp',
        '/assets/projects/la_cosecha/admin-metricas.webp',
      ],
      deskFor: [0, 1, 1, 2, 2], // which desktop screen each chapter shows
      mobile: ['/assets/projects/la_cosecha/predica-escenario-movil.webp', '/assets/projects/la_cosecha/mobile.webp'],
      phoneFor: [0, 1, 1, 1, 1], // which phone screen each chapter shows
      chapters: [
        {
          title: { es: 'Una comunidad real detrás', en: 'A real community behind it' },
          text: {
            es: 'El sitio lleva a internet lo que pasa en cada reunión: prédicas, eventos y la vida de la iglesia.',
            en: 'The site brings what happens at every meeting online: sermons, events and the life of the church.',
          },
        },
        {
          title: { es: 'Una presencia que inspira confianza', en: 'A presence that builds trust' },
          text: {
            es: 'Diseño profesional, rápido y optimizado para Google y redes sociales. Ideal para negocios, organizaciones e iglesias.',
            en: 'Professional, fast design optimised for Google and social media. Ideal for businesses, organisations and churches.',
          },
        },
        {
          title: { es: 'Pensado para el teléfono', en: 'Built for the phone' },
          text: {
            es: 'Horarios del día, ubicación, WhatsApp y redes a un toque, porque ahí es donde te buscan.',
            en: 'Today’s schedule, location, WhatsApp and social media one tap away, because that is where people look for you.',
          },
        },
        {
          title: { es: 'Tú actualizas tu información', en: 'You update your own content' },
          text: {
            es: 'Un panel administrativo propio para cambiar horarios, eventos, anuncios, galería y prédicas cada vez que quieras, sin depender de nadie.',
            en: 'Your own admin panel to change schedules, events, announcements, gallery and sermons whenever you want, without depending on anyone.',
          },
        },
        {
          title: { es: 'Métricas que se entienden', en: 'Metrics you can understand' },
          text: {
            es: 'Visitantes por día, páginas más visitadas y clics en WhatsApp, mapa y redes, para saber qué funciona.',
            en: 'Visitors per day, most visited pages and clicks on WhatsApp, the map and social media, so you know what works.',
          },
        },
      ],
    },
  },
  {
    id: 1,
    slug: 'temperature-iot',
    name: 'Temperature IoT',
    category: 'IoT',
    status: 'done',
    accent: '#ef4444',
    launch: { es: 'Noviembre 2025', en: 'November 2025' },
    client: 'CodeTree',
    shortDescription: {
      es: 'Monitoreo de temperatura y humedad con visualización en pantalla LCD.',
      en: 'Temperature and humidity monitoring with an LCD display.',
    },
    longDescription: {
      es: 'Sensores de temperatura y humedad que monitorean el ambiente en tiempo real. Los datos se muestran en una pantalla LCD y en una interfaz web. Ideal para invernaderos, bodegas y espacios que requieren control climático.',
      en: 'Temperature and humidity sensors that monitor the environment in real time. Readings appear on an LCD screen and in a web interface. Ideal for greenhouses, warehouses and climate-controlled spaces.',
    },
    technologies: ['Arduino', 'DHT22', 'LCD 16x2', 'C++', 'Node.js', 'Socket.io'],
    challenge: { es: 'Lecturas precisas en tiempo real con bajo consumo.', en: 'Accurate real-time readings with low power use.' },
    solution: { es: 'Sensor DHT22 de alta precisión y código optimizado.', en: 'A high-precision DHT22 sensor and optimised code.' },
    impact: { es: 'Menos pérdidas por condiciones climáticas adversas.', en: 'Fewer losses from adverse climate conditions.' },
    images: [],
    videos: ['/assets/projects/IoT/videos/temperature-web.mp4'],
  },
  {
    id: 2,
    slug: 'sound-sensor',
    name: 'Sound Sensor LED',
    category: 'IoT',
    status: 'done',
    accent: '#ec4899',
    launch: { es: 'Octubre 2025', en: 'October 2025' },
    client: 'CodeTree',
    shortDescription: {
      es: 'Controla la intensidad de un LED según el nivel de sonido del ambiente.',
      en: 'Controls an LED’s brightness from the room’s sound level.',
    },
    longDescription: {
      es: 'Un sensor de sonido detecta el ruido del ambiente y ajusta la intensidad de un LED de forma proporcional: a más sonido, más brillo. Útil para visualizar niveles de ruido en tiempo real.',
      en: 'A sound sensor measures ambient noise and adjusts an LED’s brightness proportionally: the louder it is, the brighter it glows. Useful for visualising noise levels in real time.',
    },
    technologies: ['Arduino', 'LM393', 'LED RGB', 'C++', 'MQTT'],
    challenge: { es: 'Calibrar el sensor para distintos rangos de sonido.', en: 'Calibrating the sensor for different sound ranges.' },
    solution: { es: 'Filtros digitales y calibración automática.', en: 'Digital filters and automatic calibration.' },
    impact: { es: 'Visualización clara del ruido en espacios de trabajo.', en: 'Clear noise visualisation in workspaces.' },
    images: [],
    videos: ['/assets/projects/IoT/videos/sound-sensor-web.mp4'],
  },
  {
    id: 3,
    slug: 'proximity-sensor',
    name: 'Proximity Sensor LED',
    category: 'IoT',
    status: 'done',
    accent: '#f97316',
    launch: { es: 'Noviembre 2025', en: 'November 2025' },
    client: 'ProxSense Technologies',
    shortDescription: {
      es: 'Enciende un LED según la proximidad de un objeto con un sensor ultrasónico.',
      en: 'Turns on an LED based on an object’s proximity using an ultrasonic sensor.',
    },
    longDescription: {
      es: 'Un sensor ultrasónico mide la distancia de los objetos y enciende un LED cuando algo se acerca a menos de una distancia configurable. Ideal para detección de presencia, alarmas y puertas automáticas.',
      en: 'An ultrasonic sensor measures the distance to objects and turns on an LED when something comes closer than a configurable distance. Ideal for presence detection, alarms and automatic doors.',
    },
    technologies: ['Arduino', 'HC-SR04', 'LED', 'C++', 'Buzzer'],
    challenge: { es: 'Medir con precisión sobre superficies distintas.', en: 'Measuring accurately on different surfaces.' },
    solution: { es: 'Promedio móvil para estabilizar las lecturas.', en: 'A moving average to stabilise readings.' },
    impact: { es: 'Detección de presencia de bajo costo.', en: 'Low-cost presence detection.' },
    images: ['/assets/projects/IoT/images/proximity-project.webp'],
    videos: [],
  },
  {
    id: 7,
    slug: 'number-counter',
    name: 'Number Counter IoT',
    category: 'IoT',
    status: 'done',
    accent: '#14b8a6',
    launch: { es: 'Octubre 2025', en: 'October 2025' },
    client: 'CountMaster Systems',
    shortDescription: {
      es: 'Contador del 1 al 9 con reinicio automático y display digital.',
      en: 'A 1-to-9 counter with automatic reset and a digital display.',
    },
    longDescription: {
      es: 'Cuenta automáticamente del 1 al 9 y se reinicia; sirve para contar productos, personas o cualquier ciclo. Incluye display digital y botón de reinicio manual.',
      en: 'Counts from 1 to 9 automatically and resets; useful for counting products, people or any cycle. Includes a digital display and a manual reset button.',
    },
    technologies: ['Arduino', '7-segment display', 'C++', 'MQTT'],
    challenge: { es: 'Conteo preciso y reinicio sincronizado.', en: 'Accurate counting and a synchronised reset.' },
    solution: { es: 'Temporizadores precisos y antirrebote en botones.', en: 'Precise timers and button debouncing.' },
    impact: { es: 'Conteo automático en líneas de producción.', en: 'Automatic counting on production lines.' },
    images: ['/assets/projects/IoT/images/counter.webp'],
    videos: [],
  },
];

export const featuredProjects = projectsData.filter((p): p is FeaturedProject => p.film !== undefined);

export const categories = [
  { id: 'all', name: { es: 'Todos', en: 'All' } },
  { id: 'SaaS', name: { es: 'SaaS', en: 'SaaS' } },
  { id: 'Web', name: { es: 'Web', en: 'Web' } },
  { id: 'AI/ML', name: { es: 'IA', en: 'AI' } },
  { id: 'Desktop', name: { es: 'Escritorio', en: 'Desktop' } },
  { id: 'IoT', name: { es: 'IoT', en: 'IoT' } },
];
