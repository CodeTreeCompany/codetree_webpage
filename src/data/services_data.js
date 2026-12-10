// src/data/services_data.js
// Shared by the home services section and the /servicios page.
import {
  FaBook,
  FaChartLine,
  FaCloudUploadAlt,
  FaCode,
  FaDatabase,
  FaMicrochip,
  FaMobileAlt,
  FaRobot,
  FaShieldAlt,
  FaSyncAlt,
} from 'react-icons/fa';

export const SERVICES = [
  {
    id: 1,
    title: "Desarrollo de Software",
    problem: "Tus procesos viven en hojas de cálculo y sistemas que no se hablan entre sí.",
    description: "Creamos soluciones personalizadas adaptadas a las necesidades específicas de tu negocio.",
    fullDescription: "Nuestro equipo de desarrolladores expertos crea aplicaciones web y de escritorio robustas, escalables y seguras. Utilizamos tecnologías modernas como React, Node.js, Python y Java para ofrecer soluciones que impulsan tu negocio.",
    icon: FaCode,
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981, #059669)",
    features: ["Software a medida", "Arquitectura escalable", "Tecnologías modernas", "Integración continua", "Pruebas automatizadas", "Documentación completa"],
    roadmap: [
      { phase: "Análisis de requisitos", duration: "1-2 semanas", description: "Identificamos las necesidades específicas de tu negocio" },
      { phase: "Diseño de arquitectura", duration: "1 semana", description: "Planificamos la estructura técnica del sistema" },
      { phase: "Desarrollo iterativo", duration: "4-12 semanas", description: "Construimos el software en sprints semanales" },
      { phase: "Pruebas y QA", duration: "1-2 semanas", description: "Aseguramos la calidad del producto" },
      { phase: "Despliegue y soporte", duration: "Continuo", description: "Implementamos y mantenemos el sistema" }
    ]
  },
  {
    id: 2,
    title: "IoT (Internet of Things)",
    problem: "No sabes qué pasa con tus equipos o tu inventario hasta que ya es tarde.",
    description: "Conectamos dispositivos y sensores para crear soluciones inteligentes y automatizadas.",
    fullDescription: "Desarrollamos soluciones IoT que conectan dispositivos físicos con sistemas digitales. Desde monitoreo ambiental hasta automatización industrial, creamos ecosistemas inteligentes que recopilan, procesan y actúan sobre datos en tiempo real.",
    icon: FaMicrochip,
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4, #0891B2)",
    features: ["Sensores y actuadores", "Conectividad MQTT", "Dashboards en tiempo real", "Alertas automatizadas", "Escalabilidad", "Seguridad de datos"],
    roadmap: [
      { phase: "Definición de sensores", duration: "1 semana", description: "Seleccionamos los sensores y actuadores adecuados" },
      { phase: "Prototipo hardware", duration: "2-3 semanas", description: "Desarrollamos el prototipo físico" },
      { phase: "Firmware y conectividad", duration: "2 semanas", description: "Programamos los dispositivos y la comunicación" },
      { phase: "Plataforma IoT", duration: "3-4 semanas", description: "Implementamos la nube para gestión de datos" },
      { phase: "Dashboard y monitoreo", duration: "2 semanas", description: "Creamos interfaces para visualización" }
    ]
  },
  {
    id: 3,
    title: "Automatización e IA",
    problem: "Tu equipo pierde horas en tareas repetitivas que una máquina haría en segundos.",
    description: "Optimiza tus procesos con soluciones inteligentes que reducen costos y aumentan la eficiencia.",
    fullDescription: "Implementamos sistemas de automatización de procesos robóticos y soluciones de inteligencia artificial que aprenden y se adaptan a tu negocio. Desde chatbots hasta sistemas de predicción, transformamos datos en decisiones inteligentes.",
    icon: FaRobot,
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #2563EB, #1D4ED8)",
    features: ["Automatización RPA", "Chatbots inteligentes", "Análisis predictivo", "Machine Learning", "Procesamiento de lenguaje natural", "Visión por computadora"],
    roadmap: [
      { phase: "Análisis de procesos", duration: "1-2 semanas", description: "Identificamos procesos automatizables" },
      { phase: "Diseño de flujos", duration: "1 semana", description: "Diseñamos la lógica de automatización" },
      { phase: "Entrenamiento de modelos", duration: "2-4 semanas", description: "Entrenamos modelos de IA" },
      { phase: "Implementación", duration: "2-3 semanas", description: "Desplegamos las soluciones" },
      { phase: "Monitoreo y mejora", duration: "Continuo", description: "Optimizamos continuamente" }
    ]
  },
  {
    id: 4,
    title: "Soluciones SaaS",
    problem: "Pagas licencias de herramientas que no se adaptan a tu forma de trabajar.",
    description: "Ofrecemos plataformas en la nube escalables que se adaptan al crecimiento de tu empresa.",
    fullDescription: "Desarrollamos productos SaaS con arquitectura multi-tenant, facturación integrada y escalabilidad automática. Tus clientes acceden desde cualquier lugar con total seguridad y disponibilidad.",
    icon: FaCloudUploadAlt,
    color: "#7C3AED",
    gradient: "linear-gradient(135deg, #7C3AED, #6D28D9)",
    features: ["Multi-tenant", "Facturación integrada", "Alta disponibilidad", "Backup automático", "API RESTful", "Monitoreo 24/7"],
    roadmap: [
      { phase: "Definición del producto", duration: "1-2 semanas", description: "Definimos las funcionalidades core" },
      { phase: "Arquitectura cloud", duration: "1 semana", description: "Diseñamos la infraestructura" },
      { phase: "Desarrollo del MVP", duration: "4-6 semanas", description: "Construimos la versión inicial" },
      { phase: "Integración de pagos", duration: "1-2 semanas", description: "Implementamos sistema de facturación" },
      { phase: "Lanzamiento y escalado", duration: "Continuo", description: "Lanzamos y escalamos el producto" }
    ]
  },
  {
    id: 5,
    title: "Ciberseguridad",
    problem: "Un ataque o una fuga de datos podría detener tu negocio y tu reputación.",
    description: "Protegemos tu infraestructura y datos con soluciones avanzadas de seguridad informática.",
    fullDescription: "Implementamos auditorías de seguridad, pruebas de penetración, cifrado de datos y monitoreo continuo. Aseguramos el cumplimiento de normativas para proteger tu activo más valioso: la información.",
    icon: FaShieldAlt,
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444, #DC2626)",
    features: ["Auditoría de seguridad", "Pruebas de penetración", "Cifrado de datos", "Monitoreo 24/7", "Cumplimiento normativo", "Respuesta a incidentes"],
    roadmap: [
      { phase: "Evaluación inicial", duration: "1-2 semanas", description: "Analizamos vulnerabilidades" },
      { phase: "Plan de seguridad", duration: "1 semana", description: "Diseñamos estrategia de protección" },
      { phase: "Implementación", duration: "2-3 semanas", description: "Implementamos medidas de seguridad" },
      { phase: "Capacitación", duration: "1 semana", description: "Entrenamos al personal" },
      { phase: "Monitoreo continuo", duration: "Continuo", description: "Monitoreo y mejora constante" }
    ]
  },
  {
    id: 6,
    title: "Apps Móviles",
    problem: "Tus clientes te buscan desde el celular y no te encuentran.",
    description: "Desarrollamos aplicaciones nativas e híbridas para iOS y Android con experiencias excepcionales.",
    fullDescription: "Creamos apps móviles con React Native, Flutter o desarrollo nativo según tus necesidades. Desde e-commerce hasta aplicaciones empresariales, entregamos experiencias fluidas, rápidas y atractivas.",
    icon: FaMobileAlt,
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    features: ["iOS y Android", "UI/UX profesional", "Notificaciones push", "Offline first", "Analytics integrado", "Actualizaciones OTA"],
    roadmap: [
      { phase: "Definición de features", duration: "1 semana", description: "Definimos funcionalidades clave" },
      { phase: "Diseño UI/UX", duration: "1-2 semanas", description: "Diseñamos la experiencia de usuario" },
      { phase: "Desarrollo", duration: "4-8 semanas", description: "Desarrollamos la aplicación" },
      { phase: "Pruebas en dispositivos", duration: "1-2 semanas", description: "Probamos en múltiples dispositivos" },
      { phase: "Publicación", duration: "1 semana", description: "Publicamos en las tiendas" }
    ]
  },
  {
    id: 7,
    title: "Transformación Digital",
    problem: "Tu competencia ya es digital y tu negocio sigue funcionando en papel.",
    description: "Acompañamos a tu empresa en el proceso de transformación digital con consultoría especializada.",
    fullDescription: "Analizamos tus procesos actuales, identificamos oportunidades de mejora y diseñamos una hoja de ruta para tu transformación digital. Capacitamos a tu equipo y te acompañamos en cada paso del camino.",
    icon: FaChartLine,
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC4899, #DB2777)",
    features: ["Consultoría estratégica", "Digitalización de procesos", "Capacitación", "Acompañamiento continuo", "Gestión del cambio", "Métricas de éxito"],
    roadmap: [
      { phase: "Diagnóstico digital", duration: "2-3 semanas", description: "Analizamos el estado actual" },
      { phase: "Estrategia digital", duration: "1-2 semanas", description: "Diseñamos la hoja de ruta" },
      { phase: "Implementación de pilotos", duration: "4-6 semanas", description: "Implementamos proyectos piloto" },
      { phase: "Escalamiento", duration: "8-12 semanas", description: "Escalamos las soluciones exitosas" },
      { phase: "Optimización continua", duration: "Continuo", description: "Mejoramos continuamente" }
    ]
  },
  {
    id: 8,
    title: "DevOps",
    problem: "Cada actualización es un riesgo y las caídas del sistema te cuestan ventas.",
    description: "Automatizamos la entrega y mantenimiento de servidores con prácticas DevOps de clase mundial.",
    fullDescription: "Implementamos pipelines CI/CD, contenedores Docker, orquestación Kubernetes y monitoreo continuo. Optimizamos la infraestructura en la nube para garantizar alta disponibilidad y despliegues sin tiempo de inactividad.",
    icon: FaSyncAlt,
    color: "#14B8A6",
    gradient: "linear-gradient(135deg, #14B8A6, #0D9488)",
    features: ["CI/CD pipelines", "Contenedores Docker", "Kubernetes", "Monitoreo continuo", "Infraestructura como código", "Gestión de logs"],
    roadmap: [
      { phase: "Evaluación de infraestructura", duration: "1 semana", description: "Analizamos la infraestructura actual" },
      { phase: "Diseño DevOps", duration: "1 semana", description: "Diseñamos la estrategia DevOps" },
      { phase: "Implementación CI/CD", duration: "2-3 semanas", description: "Configuramos pipelines" },
      { phase: "Containerización", duration: "1-2 semanas", description: "Migramos a contenedores" },
      { phase: "Monitoreo y optimización", duration: "Continuo", description: "Optimizamos continuamente" }
    ]
  },
  {
    id: 9,
    title: "Data Analysis",
    problem: "Tienes datos por todos lados, pero decides a ciegas.",
    description: "Transformamos tus datos en insights accionables con dashboards interactivos y visualizaciones avanzadas.",
    fullDescription: "Desarrollamos dashboards personalizados, implementamos ETL pipelines, análisis predictivo con machine learning y reporting automatizado. Convierte datos complejos en decisiones estratégicas con visualizaciones claras.",
    icon: FaDatabase,
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)",
    features: ["Dashboards interactivos", "ETL pipelines", "Análisis predictivo", "Reporting automatizado", "Big Data", "Data Warehousing"],
    roadmap: [
      { phase: "Auditoría de datos", duration: "1-2 semanas", description: "Analizamos fuentes de datos" },
      { phase: "Diseño de dashboards", duration: "1 semana", description: "Diseñamos visualizaciones" },
      { phase: "Implementación ETL", duration: "2-3 semanas", description: "Implementamos pipelines" },
      { phase: "Modelado predictivo", duration: "2-4 semanas", description: "Creamos modelos de ML" },
      { phase: "Dashboard final", duration: "1-2 semanas", description: "Entregamos dashboards completos" }
    ]
  },
  {
    id: 10,
    title: "Software Contable",
    problem: "Cerrar el mes te toma días y los errores en facturas te cuestan dinero.",
    description: "Desarrollamos sistemas contables robustos que cumplen con las normativas fiscales vigentes.",
    fullDescription: "Creamos software de contabilidad personalizado con módulos de facturación electrónica, libros contables, conciliaciones bancarias, reportes fiscales y gestión de inventarios. Cumplimos con las normativas tributarias de cada país.",
    icon: FaBook,
    color: "#F97316",
    gradient: "linear-gradient(135deg, #F97316, #EA580C)",
    features: ["Facturación electrónica", "Libros contables", "Conciliación bancaria", "Reportes fiscales", "Gestión de inventarios", "Cumplimiento tributario"],
    roadmap: [
      { phase: "Análisis normativo", duration: "1-2 semanas", description: "Analizamos requisitos fiscales" },
      { phase: "Diseño del sistema", duration: "1-2 semanas", description: "Diseñamos la arquitectura contable" },
      { phase: "Desarrollo de módulos", duration: "6-10 semanas", description: "Desarrollamos módulos específicos" },
      { phase: "Validación fiscal", duration: "2 semanas", description: "Validamos con normativas" },
      { phase: "Implementación", duration: "1-2 semanas", description: "Implementamos en producción" }
    ]
  }
];

// Shown on the home page
export const FEATURED_IDS = [1, 3, 9];
