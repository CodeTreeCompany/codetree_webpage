// src/pages/projects/projectsData.js
// Every text field is a { es, en } pair, picked with t() from useLang().
// `film` marks the flagship projects told as a cinematic scroll story at the top
// of /proyectos; the rest appear in the grid below.

const HM = '/assets/projects/hatomaster';
const KV = '/assets/projects/karinov';
const SB = '/assets/projects/sabores';

export const STATUS = {
  live: { es: 'Negocio activo', en: 'Live business' },
  dev: { es: 'En desarrollo', en: 'In development' },
  done: { es: 'Completado', en: 'Completed' },
};

export const projectsData = [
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
    tagline: { es: 'Tu finca, en un solo lugar.', en: 'Your whole farm, in one place.' },
    shortDescription: {
      es: 'Plataforma de gestión ganadera que funciona sin internet: leche, alimentación, salud, costos y contabilidad. Lanzamiento en enero de 2027.',
      en: 'Livestock management platform that works offline: milk, feeding, health, costs and accounting. Launching January 2027.',
    },
    longDescription: {
      es: 'HatoMaster es una plataforma SaaS para ganaderos que funciona incluso sin conexión a internet y sincroniza sola cuando vuelve la señal. Lleva el registro de cada animal, la producción de leche por semana y por mes, las raciones y el inventario de la bodega, la salud y la reproducción, los gastos y la contabilidad completa de la finca, con estados de resultados y reportes en PDF. Incluye a Brisa, una asistente a la que el productor le puede preguntar por cualquier animal. El lanzamiento oficial será en enero de 2027.',
      en: 'HatoMaster is a SaaS platform for cattle farmers that works even without an internet connection and syncs on its own when the signal returns. It tracks every animal, weekly and monthly milk production, feed rations and warehouse stock, health and breeding, expenses and the farm’s full accounting, with income statements and PDF reports. It includes Brisa, an assistant the farmer can ask about any animal. The official launch is January 2027.',
    },
    partnership: {
      es: 'CodeTree es parte de HatoMaster. Todo el desarrollo, la guía técnica y la logística del proyecto vienen de nuestro equipo.',
      en: 'CodeTree is part of HatoMaster. All of the project’s development, technical guidance and logistics come from our team.',
    },
    technologies: ['Django', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'TailwindCSS', 'PWA'],
    challenge: {
      es: 'Que una finca sin señal pueda trabajar todo el día sin perder un solo registro.',
      en: 'Letting a farm with no signal work all day without losing a single record.',
    },
    solution: {
      es: 'Aplicación web progresiva con almacenamiento local y una cola de sincronización que envía los cambios en cuanto hay conexión.',
      en: 'A progressive web app with local storage and a sync queue that sends changes as soon as there is a connection.',
    },
    impact: {
      es: 'El productor ve en minutos cuánto produce, cuánto gasta y cuánto gana cada semana.',
      en: 'Farmers see in minutes how much they produce, spend and earn each week.',
    },
    images: [
      `${HM}/leche-semana.webp`,
      `${HM}/leche-graficos.webp`,
      `${HM}/alimentacion.webp`,
      `${HM}/contabilidad.webp`,
      `${HM}/movil-animal.webp`,
      `${HM}/movil-costos.webp`,
      `${HM}/movil-mas.webp`,
      `${HM}/feria30.jpg`,
      `${HM}/las_cabras.jpg`,
      `${HM}/3er_lugar.jpg`,
      `${HM}/inventory.png`,
      `${HM}/daily-milk.png`,
    ],
    videos: [],
    demoUrl: 'https://www.hatomaster.online/',
    film: {
      desktop: [`${HM}/leche-semana.webp`, `${HM}/alimentacion.webp`, `${HM}/contabilidad.webp`],
      mobile: [`${HM}/movil-animal.webp`, `${HM}/movil-costos.webp`, `${HM}/movil-mas.webp`],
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
    url: { es: 'Servidor propio · Ubuntu + Docker', en: 'Own server · Ubuntu + Docker' },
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
    shortDescription: {
      es: 'Traductor bidireccional de lenguaje de señas con IA y visión por computadora, presentado en vivo.',
      en: 'Two-way sign-language translator using AI and computer vision, demonstrated live.',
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
      '/assets/projects/sign_bridge/presentation.jpg',
      '/assets/projects/sign_bridge/img2.jpg',
      '/assets/projects/sign_bridge/img3.jpg',
    ],
    videos: [],
  },
  {
    id: 6,
    slug: 'negocio-plus',
    name: 'Negocio+',
    category: 'Desktop',
    status: 'done',
    accent: '#06b6d4',
    launch: { es: 'Marzo 2024', en: 'March 2024' },
    client: 'PYME Solutions',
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
      '/assets/projects/negocio+/graph.jpg',
      '/assets/projects/negocio+/stock_validation.jpg',
      '/assets/projects/negocio+/sells.jpg',
      '/assets/projects/negocio+/orders.jpg',
    ],
    videos: [],
  },
  {
    id: 8,
    slug: 'la-cosecha',
    name: 'La Cosecha',
    category: 'Web',
    status: 'done',
    accent: '#22c55e',
    launch: { es: '2026', en: '2026' },
    client: 'Comunidad Evangélica La Cosecha',
    shortDescription: {
      es: 'Sitio web oficial de la Comunidad Evangélica La Cosecha en Juigalpa, Chontales.',
      en: 'Official website of the La Cosecha Evangelical Community in Juigalpa, Chontales.',
    },
    longDescription: {
      es: 'Sitio web institucional para la Comunidad Evangélica La Cosecha (Asambleas de Dios). Presenta la identidad de la iglesia, sus ministerios, células, horarios de culto con agenda semanal dinámica, eventos, prédicas, peticiones de oración y ubicación, con acceso directo a WhatsApp y redes sociales.',
      en: 'Institutional website for the La Cosecha Evangelical Community (Assemblies of God). It presents the church’s identity, ministries, small groups, service times with a dynamic weekly schedule, events, sermons, prayer requests and location, with direct access to WhatsApp and social media.',
    },
    technologies: ['Astro', 'JavaScript', 'CSS', 'SEO / Open Graph', { es: 'Diseño responsive', en: 'Responsive design' }],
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
    images: ['/assets/projects/la_cosecha/desktop.webp', '/assets/projects/la_cosecha/mobile.webp'],
    videos: [],
    demoUrl: 'https://www.comunidadlacosecha.com/',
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
    videos: ['/assets/projects/IoT/videos/temperature.mp4'],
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
    videos: ['/assets/projects/IoT/videos/sound-sensor.mp4'],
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
    images: ['/assets/projects/IoT/images/proximity-project.jpg'],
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
    images: ['/assets/projects/IoT/images/counter.jpg'],
    videos: [],
  },
];

export const featuredProjects = projectsData.filter((p) => p.film);

export const categories = [
  { id: 'all', name: { es: 'Todos', en: 'All' } },
  { id: 'SaaS', name: { es: 'SaaS', en: 'SaaS' } },
  { id: 'Web', name: { es: 'Web', en: 'Web' } },
  { id: 'AI/ML', name: { es: 'IA', en: 'AI' } },
  { id: 'Desktop', name: { es: 'Escritorio', en: 'Desktop' } },
  { id: 'IoT', name: { es: 'IoT', en: 'IoT' } },
];
