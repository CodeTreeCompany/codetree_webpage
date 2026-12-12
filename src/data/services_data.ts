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
import type { IconType } from 'react-icons';
import type { Lang } from '../i18n/lang';

export interface RoadmapStep {
  phase: string;
  duration: string;
  description: string;
}

export interface Service {
  id: number;
  title: string;
  problem: string;
  description: string;
  fullDescription: string;
  icon: IconType;
  color: string;
  gradient: string;
  features: string[];
  roadmap: RoadmapStep[];
}

type Translation = Pick<Service, 'title' | 'problem' | 'description' | 'fullDescription' | 'features'> & {
  roadmap: [phase: string, description: string][];
};

export const SERVICES: Service[] = [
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

// ---------- English copy, merged over SERVICES by id (see localizeServices) ----------
const EN: Record<number, Translation> = {
  1: {
    title: 'Software Development',
    problem: 'Your processes live in spreadsheets and systems that do not talk to each other.',
    description: 'We build custom solutions tailored to the specific needs of your business.',
    fullDescription: 'Our team of expert developers builds robust, scalable and secure web and desktop applications. We use modern technologies such as React, Node.js, Python and Java to deliver solutions that move your business forward.',
    features: ['Custom software', 'Scalable architecture', 'Modern technologies', 'Continuous integration', 'Automated testing', 'Complete documentation'],
    roadmap: [
      ['Requirements analysis', 'We identify the specific needs of your business'],
      ['Architecture design', 'We plan the technical structure of the system'],
      ['Iterative development', 'We build the software in weekly sprints'],
      ['Testing and QA', 'We make sure the product meets quality standards'],
      ['Deployment and support', 'We launch and maintain the system'],
    ],
  },
  2: {
    title: 'IoT (Internet of Things)',
    problem: 'You do not know what is happening with your equipment or stock until it is too late.',
    description: 'We connect devices and sensors to create smart, automated solutions.',
    fullDescription: 'We build IoT solutions that connect physical devices with digital systems. From environmental monitoring to industrial automation, we create smart ecosystems that collect, process and act on data in real time.',
    features: ['Sensors and actuators', 'MQTT connectivity', 'Real-time dashboards', 'Automated alerts', 'Scalability', 'Data security'],
    roadmap: [
      ['Sensor definition', 'We choose the right sensors and actuators'],
      ['Hardware prototype', 'We build the physical prototype'],
      ['Firmware and connectivity', 'We program the devices and their communication'],
      ['IoT platform', 'We set up the cloud to manage the data'],
      ['Dashboard and monitoring', 'We create interfaces to visualise it'],
    ],
  },
  3: {
    title: 'Automation and AI',
    problem: 'Your team loses hours on repetitive tasks a machine could do in seconds.',
    description: 'Streamline your processes with smart solutions that cut costs and raise efficiency.',
    fullDescription: 'We implement robotic process automation and artificial-intelligence solutions that learn and adapt to your business. From chatbots to forecasting systems, we turn data into smart decisions.',
    features: ['RPA automation', 'Smart chatbots', 'Predictive analytics', 'Machine learning', 'Natural language processing', 'Computer vision'],
    roadmap: [
      ['Process analysis', 'We find the processes that can be automated'],
      ['Flow design', 'We design the automation logic'],
      ['Model training', 'We train the AI models'],
      ['Implementation', 'We deploy the solutions'],
      ['Monitoring and improvement', 'We keep optimising'],
    ],
  },
  4: {
    title: 'SaaS Solutions',
    problem: 'You pay for licences of tools that do not fit the way you work.',
    description: 'Scalable cloud platforms that grow with your company.',
    fullDescription: 'We build SaaS products with multi-tenant architecture, built-in billing and automatic scaling. Your customers sign in from anywhere with full security and availability.',
    features: ['Multi-tenant', 'Built-in billing', 'High availability', 'Automatic backups', 'RESTful API', '24/7 monitoring'],
    roadmap: [
      ['Product definition', 'We define the core features'],
      ['Cloud architecture', 'We design the infrastructure'],
      ['MVP development', 'We build the first version'],
      ['Payments integration', 'We set up the billing system'],
      ['Launch and scaling', 'We launch and scale the product'],
    ],
  },
  5: {
    title: 'Cybersecurity',
    problem: 'An attack or a data leak could stop your business and hurt your reputation.',
    description: 'We protect your infrastructure and data with advanced security solutions.',
    fullDescription: 'We run security audits, penetration tests, data encryption and continuous monitoring, and we make sure you comply with regulations to protect your most valuable asset: information.',
    features: ['Security audit', 'Penetration testing', 'Data encryption', '24/7 monitoring', 'Regulatory compliance', 'Incident response'],
    roadmap: [
      ['Initial assessment', 'We analyse vulnerabilities'],
      ['Security plan', 'We design the protection strategy'],
      ['Implementation', 'We put the security measures in place'],
      ['Training', 'We train your staff'],
      ['Continuous monitoring', 'Ongoing monitoring and improvement'],
    ],
  },
  6: {
    title: 'Mobile Apps',
    problem: 'Your customers look for you on their phones and cannot find you.',
    description: 'Native and hybrid apps for iOS and Android with outstanding experiences.',
    fullDescription: 'We build mobile apps with React Native, Flutter or native development, depending on your needs. From e-commerce to business apps, we deliver smooth, fast and attractive experiences.',
    features: ['iOS and Android', 'Professional UI/UX', 'Push notifications', 'Offline first', 'Built-in analytics', 'OTA updates'],
    roadmap: [
      ['Feature definition', 'We define the key features'],
      ['UI/UX design', 'We design the user experience'],
      ['Development', 'We build the app'],
      ['Device testing', 'We test on many devices'],
      ['Publishing', 'We publish it in the stores'],
    ],
  },
  7: {
    title: 'Digital Transformation',
    problem: 'Your competitors are already digital and your business still runs on paper.',
    description: 'We guide your company through its digital transformation with expert consulting.',
    fullDescription: 'We analyse your current processes, find opportunities to improve and design a roadmap for your digital transformation. We train your team and stay with you every step of the way.',
    features: ['Strategic consulting', 'Process digitalisation', 'Training', 'Ongoing support', 'Change management', 'Success metrics'],
    roadmap: [
      ['Digital diagnosis', 'We analyse where you are today'],
      ['Digital strategy', 'We design the roadmap'],
      ['Pilot projects', 'We run pilot projects'],
      ['Scaling', 'We scale the solutions that work'],
      ['Continuous optimisation', 'We keep improving'],
    ],
  },
  8: {
    title: 'DevOps',
    problem: 'Every update is a risk and downtime costs you sales.',
    description: 'We automate server delivery and maintenance with world-class DevOps practices.',
    fullDescription: 'We set up CI/CD pipelines, Docker containers, Kubernetes orchestration and continuous monitoring. We optimise your cloud infrastructure for high availability and zero-downtime deployments.',
    features: ['CI/CD pipelines', 'Docker containers', 'Kubernetes', 'Continuous monitoring', 'Infrastructure as code', 'Log management'],
    roadmap: [
      ['Infrastructure assessment', 'We analyse your current infrastructure'],
      ['DevOps design', 'We design the DevOps strategy'],
      ['CI/CD implementation', 'We configure the pipelines'],
      ['Containerisation', 'We move to containers'],
      ['Monitoring and optimisation', 'We keep optimising'],
    ],
  },
  9: {
    title: 'Data Analysis',
    problem: 'You have data everywhere, yet you decide blindly.',
    description: 'We turn your data into actionable insights with interactive dashboards and rich visualisations.',
    fullDescription: 'We build custom dashboards, ETL pipelines, predictive analysis with machine learning and automated reporting. Turn complex data into strategic decisions with clear visualisations.',
    features: ['Interactive dashboards', 'ETL pipelines', 'Predictive analytics', 'Automated reporting', 'Big Data', 'Data warehousing'],
    roadmap: [
      ['Data audit', 'We analyse your data sources'],
      ['Dashboard design', 'We design the visualisations'],
      ['ETL implementation', 'We build the pipelines'],
      ['Predictive modelling', 'We create ML models'],
      ['Final dashboard', 'We deliver complete dashboards'],
    ],
  },
  10: {
    title: 'Accounting Software',
    problem: 'Closing the month takes days and invoice mistakes cost you money.',
    description: 'Robust accounting systems that comply with current tax regulations.',
    fullDescription: 'We build custom accounting software with e-invoicing, ledgers, bank reconciliation, tax reports and inventory management modules, compliant with each country’s tax rules.',
    features: ['E-invoicing', 'Accounting ledgers', 'Bank reconciliation', 'Tax reports', 'Inventory management', 'Tax compliance'],
    roadmap: [
      ['Regulatory analysis', 'We analyse the tax requirements'],
      ['System design', 'We design the accounting architecture'],
      ['Module development', 'We build the specific modules'],
      ['Tax validation', 'We validate against regulations'],
      ['Implementation', 'We go live in production'],
    ],
  },
};

const enDuration = (d: string) =>
  d === 'Continuo' ? 'Ongoing' : d.replace(/semanas/, 'weeks').replace(/semana/, 'week');

// Returns SERVICES in the given language (Spanish is the source)
export const localizeServices = (lang: Lang): Service[] =>
  lang !== 'en'
    ? SERVICES
    : SERVICES.map((s) => {
        const en = EN[s.id];
        if (!en) return s;
        return {
          ...s,
          ...en,
          roadmap: s.roadmap.map((r, i) => ({
            ...r,
            phase: en.roadmap[i]?.[0] ?? r.phase,
            description: en.roadmap[i]?.[1] ?? r.description,
            duration: enDuration(r.duration),
          })),
        };
      });
