// src/components/sections/why_choose_us/WhyChooseUs.jsx
import React, { useEffect, useState, useRef } from 'react';
import { 
  FaCheckCircle,
  FaRocket,
  FaShieldAlt,
  FaHeadset,
  FaChartLine,
  FaCode,
  FaUsers,
  FaClock,
  FaHandshake,
  FaLightbulb,
  FaTrophy,
  FaGlobe
} from 'react-icons/fa';
import styles from './WhyChooseUs.module.css';
import Button from '../../common/button/Button';
import Modal from '../../common/ui/Modal';
import ContactForm from '../contact/ContactForm';
import FloatingShapes from '../../common/shapes/FloatingShapes';
import WhyScene from './WhyScene';
import ComparisonDuel from './ComparisonDuel';
import { useLang } from '../../../i18n/LanguageContext';

const AUTO_MS = 5200; // time on each step while the visitor isn't interacting

const WhyChooseUs = () => {
  const { t } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('technology');
  const sectionRef = useRef(null);

  const advantages = {
    technology: {
      problem: t({ es: 'Software lento, difícil de mantener y que no crece con tu negocio.', en: 'Slow software that is hard to maintain and does not grow with your business.' }),
      solution: t({ es: 'Lo construimos con arquitecturas modernas y escalables, listas para crecer contigo.', en: 'We build it on modern, scalable architectures ready to grow with you.' }),
      title: t({ es: 'Tecnología de Vanguardia', en: 'Cutting-edge Technology' }),
      icon: FaCode,
      color: "#10B981",
      points: [
        t({ es: 'Arquitecturas modernas y escalables (Microservicios, Serverless)', en: 'Modern, scalable architectures (microservices, serverless)' }),
        t({ es: 'Tecnologías actualizadas (React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust)', en: 'Up-to-date technologies (React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust)' }),
        t({ es: 'Prácticas DevOps y CI/CD automatizados', en: 'DevOps practices and automated CI/CD' }),
        t({ es: 'Infraestructura cloud-native con Docker (AWS, Azure, GCP)', en: 'Cloud-native infrastructure with Docker (AWS, Azure, GCP)' }),
        t({ es: 'Seguridad implementada desde el diseño (DevSecOps)', en: 'Security built in from the design (DevSecOps)' })
      ]
    },
    process: {
      problem: t({ es: 'Proyectos que se alargan meses sin resultados visibles.', en: 'Projects that drag on for months with no visible results.' }),
      solution: t({ es: 'Entregas semanales demostrables: ves y pruebas el avance cada semana.', en: 'Weekly demos: you see and try the progress every week.' }),
      title: t({ es: 'Metodología Probada', en: 'Proven Methodology' }),
      icon: FaChartLine,
      color: "#2563EB",
      points: [
        t({ es: 'Entregas incrementales con valor tangible', en: 'Incremental deliveries with tangible value' }),
        t({ es: 'Revisiones de código y QA riguroso', en: 'Code reviews and rigorous QA' }),
        t({ es: 'Documentación técnica completa', en: 'Complete technical documentation' }),
        t({ es: 'Pruebas automatizadas (Unitarias, Integración, E2E)', en: 'Automated tests (unit, integration, E2E)' }),
        t({ es: 'Sprints semanales con entregas demostrables', en: 'Weekly sprints with demoable deliveries' })
      ]
    },
    support: {
      problem: t({ es: 'Te entregan el sistema y desaparecen cuando algo falla.', en: 'They hand over the system and vanish when something breaks.' }),
      solution: t({ es: 'Te acompañamos después del lanzamiento con SLA claros y soporte 24/7.', en: 'We stay with you after launch with clear SLAs and 24/7 support.' }),
      title: t({ es: 'Soporte y Confianza', en: 'Support and Trust' }),
      icon: FaHeadset,
      color: "#7C3AED",
      points: [
        t({ es: 'Acompañamiento post-lanzamiento garantizado', en: 'Guaranteed post-launch support' }),
        t({ es: 'SLA claros y tiempos de respuesta definidos', en: 'Clear SLAs and defined response times' }),
        t({ es: 'Capacitación a tu equipo incluida', en: 'Training for your team included' }),
        t({ es: 'Disponibilidad 24/7 para emergencias', en: '24/7 availability for emergencies' }),
        t({ es: 'Mejora continua y optimización post-entrega', en: 'Continuous improvement and post-delivery optimisation' })
      ]
    },
    team: {
      problem: t({ es: 'Un solo desarrollador que no cubre todo lo que tu proyecto necesita.', en: 'A single developer who cannot cover everything your project needs.' }),
      solution: t({ es: 'Un equipo completo de desarrollo, QA, UX y DevOps dedicado a tu proyecto.', en: 'A full development, QA, UX and DevOps team dedicated to your project.' }),
      title: t({ es: 'Equipo Especializado', en: 'Specialised Team' }),
      icon: FaUsers,
      color: "#F59E0B",
      points: [
        t({ es: 'Profesionales certificados y con experiencia', en: 'Certified, experienced professionals' }),
        t({ es: 'Equipo multidisciplinario (Desarrollo, QA, UX, DevOps)', en: 'Multidisciplinary team (development, QA, UX, DevOps)' }),
        t({ es: 'Formación continua en últimas tecnologías', en: 'Ongoing training in the latest technologies' }),
        t({ es: 'Comunicación clara y transparente', en: 'Clear, transparent communication' }),
        t({ es: 'Dedicación exclusiva a tu proyecto', en: 'Exclusive dedication to your project' })
      ]
    },
    value: {
      problem: t({ es: 'Costos ocultos y presupuestos que se disparan a mitad del proyecto.', en: 'Hidden costs and budgets that explode halfway through the project.' }),
      solution: t({ es: 'Precios claros, pagos flexibles y retorno medible desde las primeras entregas.', en: 'Clear prices, flexible payments and measurable returns from the first deliveries.' }),
      title: t({ es: 'Valor por tu Inversión', en: 'Value for your Investment' }),
      icon: FaTrophy,
      color: "#EC4899",
      points: [
        t({ es: 'Precios competitivos sin sacrificar calidad', en: 'Competitive prices without sacrificing quality' }),
        t({ es: 'Modelos flexibles de pago (por módulo, suscripción)', en: 'Flexible payment models (per module, subscription)' }),
        t({ es: 'ROI medible desde las primeras entregas', en: 'Measurable ROI from the first deliveries' }),
        t({ es: 'Sin costos ocultos ni sorpresas', en: 'No hidden costs or surprises' }),
        t({ es: 'Garantía de satisfacción', en: 'Satisfaction guarantee' })
      ]
    },
    innovation: {
      problem: t({ es: 'Procesos manuales que consumen el tiempo de tu equipo.', en: 'Manual processes that eat up your team’s time.' }),
      solution: t({ es: 'Automatizamos con IA para que tu equipo se enfoque en lo importante.', en: 'We automate with AI so your team can focus on what matters.' }),
      title: t({ es: 'Innovación Constante', en: 'Constant Innovation' }),
      icon: FaLightbulb,
      color: "#06B6D4",
      points: [
        t({ es: 'Investigación continua en nuevas tecnologías', en: 'Continuous research into new technologies' }),
        t({ es: 'Implementación de IA y automatización inteligente', en: 'AI and smart automation' }),
        t({ es: 'Soluciones preparadas para el futuro', en: 'Future-ready solutions' }),
        t({ es: 'Adaptación rápida a cambios del mercado', en: 'Fast adaptation to market changes' }),
        t({ es: 'Propiedad intelectual totalmente tuya', en: 'Intellectual property fully yours' })
      ]
    }
  };

  // Each aspect starts from a real client problem, then how we fix it
  const comparisons = [
    {
      aspect: t({ es: 'Tecnologías utilizadas', en: 'Technologies used' }),
      problem: t({ es: 'Tu sistema quedó obsoleto y nadie quiere (ni puede) mantenerlo.', en: 'Your system is outdated and nobody wants (or is able) to maintain it.' }),
      codetree: t({ es: 'Tecnologías modernas y probadas: React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust y Docker.', en: 'Modern, proven technologies: React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust and Docker.' }),
      others: t({ es: 'Tecnologías obsoletas que encarecen cada cambio.', en: 'Outdated technologies that make every change expensive.' }),
      tags: ["React", "React Native", "TypeScript", "Astro", "Rust", "Docker"],
    },
    {
      aspect: t({ es: 'Metodología de trabajo', en: 'Work methodology' }),
      problem: t({ es: 'Pagas meses de desarrollo sin ver avances reales.', en: 'You pay for months of development without seeing real progress.' }),
      codetree: t({ es: 'Entregas semanales demostrables: pruebas el avance cada semana.', en: 'Weekly demos: you try the progress every week.' }),
      others: t({ es: 'Meses sin entregas y sorpresas al final.', en: 'Months without deliveries and surprises at the end.' }),
      tags: ["Scrum", t({ es: 'Demos semanales', en: 'Weekly demos' }), t({ es: 'Entregas continuas', en: 'Continuous delivery' })],
    },
    {
      aspect: t({ es: 'Calidad de código', en: 'Code quality' }),
      problem: t({ es: 'Cada actualización rompe algo que antes funcionaba.', en: 'Every update breaks something that used to work.' }),
      codetree: t({ es: 'Pruebas automatizadas y revisiones de código en cada cambio.', en: 'Automated tests and code reviews on every change.' }),
      others: t({ es: 'Testing mínimo o nulo; los errores llegan a tus clientes.', en: 'Little or no testing; bugs reach your customers.' }),
      tags: ["Tests E2E", "Code review", "CI/CD"],
    },
    {
      aspect: t({ es: 'Documentación', en: 'Documentation' }),
      problem: t({ es: 'Si el desarrollador se va, nadie entiende el sistema.', en: 'If the developer leaves, nobody understands the system.' }),
      codetree: t({ es: 'Documentación técnica y funcional completa, siempre al día.', en: 'Complete technical and functional documentation, always up to date.' }),
      others: t({ es: 'Inexistente o desactualizada.', en: 'Missing or outdated.' }),
      tags: [t({ es: 'Técnica', en: 'Technical' }), t({ es: 'Funcional', en: 'Functional' }), t({ es: 'Siempre al día', en: 'Always up to date' })],
    },
    {
      aspect: t({ es: 'Soporte post-entrega', en: 'Post-delivery support' }),
      problem: t({ es: 'Después de la entrega, nadie responde cuando algo falla.', en: 'After delivery, nobody answers when something breaks.' }),
      codetree: t({ es: 'Acompañamiento garantizado con SLA claro y soporte 24/7.', en: 'Guaranteed support with a clear SLA and 24/7 help.' }),
      others: t({ es: 'Soporte limitado o nulo después de cobrar.', en: 'Little or no support once they get paid.' }),
      tags: [t({ es: 'SLA claro', en: 'Clear SLA' }), "24/7", t({ es: 'Capacitación', en: 'Training' })],
    },
    {
      aspect: t({ es: 'Seguridad', en: 'Security' }),
      problem: t({ es: 'Tus datos y los de tus clientes están expuestos.', en: 'Your data and your customers’ data are exposed.' }),
      codetree: t({ es: 'DevSecOps, cifrado y auditorías regulares desde el diseño.', en: 'DevSecOps, encryption and regular audits from the design.' }),
      others: t({ es: 'La seguridad se agrega al final, si se agrega.', en: 'Security is added at the end, if at all.' }),
      tags: ["DevSecOps", t({ es: 'Auditorías', en: 'Audits' }), t({ es: 'Cifrado', en: 'Encryption' })],
    },
    {
      aspect: t({ es: 'Escalabilidad', en: 'Scalability' }),
      problem: t({ es: 'El sistema se cae justo cuando tu negocio crece.', en: 'The system goes down just when your business grows.' }),
      codetree: t({ es: 'Arquitectura cloud-native con Docker que escala sola.', en: 'Cloud-native architecture with Docker that scales on its own.' }),
      others: t({ es: 'Escalar es lento, costoso y reactivo.', en: 'Scaling is slow, expensive and reactive.' }),
      tags: ["Cloud-native", "Docker", t({ es: 'Auto-escalado', en: 'Auto-scaling' })],
    },
    {
      aspect: t({ es: 'Plazos de entrega', en: 'Delivery times' }),
      problem: t({ es: 'Las fechas de entrega se mueven una y otra vez.', en: 'Delivery dates keep moving again and again.' }),
      codetree: t({ es: 'Hitos claros con un margen realista que sí se cumple.', en: 'Clear milestones with a realistic buffer that we actually meet.' }),
      others: t({ es: 'Plazos irreales y entregas tardías.', en: 'Unrealistic deadlines and late deliveries.' }),
      tags: [t({ es: 'Hitos claros', en: 'Clear milestones' }), t({ es: 'Buffer realista', en: 'Realistic buffer' }), t({ es: 'Sin sorpresas', en: 'No surprises' })],
    },
  ];

  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const keys = Object.keys(advantages);
  const steps = keys.map((key) => ({ key, ...advantages[key] }));
  const activeIndex = keys.indexOf(activeTab);
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoPlaying = inView && !reduceMotion;

  // Endless loop: every step schedules the next one and the last wraps to the
  // first. A click just restarts the countdown from the chosen step.
  useEffect(() => {
    if (!autoPlaying) return undefined;
    const id = setTimeout(() => {
      setActiveTab(keys[(activeIndex + 1) % keys.length]);
    }, AUTO_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaying, activeIndex]);

  const selectTab = (key) => setActiveTab(key);

  const openContactModal = () => {
        setIsContactModalOpen(true);
    };

  const closeContactModal = () => {
        setIsContactModalOpen(false);
    };

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const currentAdvantage = advantages[activeTab];
  const AdvantageIcon = currentAdvantage.icon;

    return (
  <>
            <section ref={sectionRef} className={`${styles.whyChooseUs} shape-host`}>
              <FloatingShapes layout="sparse" />
      <div className={styles.container}>
        <div className={`${styles.header} ${isVisible ? styles.animateIn : ''}`}>
          <span className={styles.badge}>{t({ es: '¿Por qué elegirnos?', en: 'Why choose us?' })}</span>
          <h2 className={styles.title}>
            {t({ es: 'Marcamos la ', en: 'We make the ' })}
            <span className={styles.gradientText}>{t({ es: 'diferencia', en: 'difference' })}</span>
          </h2>
          <p className={styles.subtitle}>
            {t({
              es: 'Identificamos los problemas que frenan tu negocio y los resolvemos con software que funciona',
              en: 'We find the problems holding your business back and solve them with software that works',
            })}
          </p>
        </div>

        <div className={styles.showcase}>
        <div className={styles.showcaseText}>
        {/* Advantages Tabs */}
        <div className={`${styles.tabsContainer} ${isVisible ? styles.animateIn : ''}`}>
          {Object.entries(advantages).map(([key, value]) => {
            const TabIcon = value.icon;
            return (
              <button
                key={key}
                className={`${styles.tab} ${activeTab === key ? styles.active : ''}`}
                onClick={() => selectTab(key)}
                aria-pressed={activeTab === key}
                style={{ '--tab-c': value.color }}
              >
                <TabIcon className={styles.tabIcon} style={{ color: activeTab === key ? value.color : 'var(--text-secondary)' }} />
                <span>{value.title}</span>
                <div
                  key={activeTab === key ? `on-${activeIndex}-${autoPlaying}` : 'off'}
                  className={`${styles.tabIndicator} ${activeTab === key && autoPlaying ? styles.tabProgress : ''}`}
                  style={{ background: value.color, '--auto-ms': `${AUTO_MS}ms` }}
                ></div>
              </button>
            );
          })}
        </div>

        {/* Active Advantage Content */}
        <div className={`${styles.advantageContent} ${isVisible ? styles.animateIn : ''}`} key={activeTab}>
          <div className={styles.advantageHeader}>
            <div className={styles.advantageIcon} style={{ background: currentAdvantage.color }}>
              <AdvantageIcon />
            </div>
            <h3>{currentAdvantage.title}</h3>
          </div>
          <div className={styles.problemFix}>
            <div className={styles.pfProblem}>
              <span className={styles.pfKicker}>{t({ es: 'El problema', en: 'The problem' })}</span>
              <p>{currentAdvantage.problem}</p>
            </div>
            <span className={styles.pfArrow} style={{ color: currentAdvantage.color }} aria-hidden="true">→</span>
            <div className={styles.pfFix} style={{ '--fix-c': currentAdvantage.color }}>
              <span className={styles.pfKicker}>{t({ es: 'Cómo lo resolvemos', en: 'How we solve it' })}</span>
              <p>{currentAdvantage.solution}</p>
            </div>
          </div>
          <div className={styles.advantagePoints}>
            {currentAdvantage.points.map((point, idx) => (
              <div key={idx} className={styles.advantagePoint} style={{ '--d': `${idx * 70}ms` }}>
                <FaCheckCircle className={styles.checkIcon} style={{ color: currentAdvantage.color }} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        </div>

        <div className={`${styles.sceneCol} ${isVisible ? styles.animateIn : ''}`}>
          <WhyScene steps={steps} activeIndex={activeIndex} onSelect={selectTab} running={inView} />
        </div>
        </div>

        {/* Comparison: animated duel + full table */}
        <ComparisonDuel comparisons={comparisons} />

        {/* Stats Section */}
        <div className={`${styles.statsSection} ${isVisible ? styles.animateIn : ''}`}>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>{t({ es: 'Proyectos entregados', en: 'Projects delivered' })}</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>{t({ es: 'Clientes satisfechos', en: 'Happy clients' })}</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>5+</div>
            <div className={styles.statLabel}>{t({ es: 'Años de experiencia', en: 'Years of experience' })}</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>24/7</div>
            <div className={styles.statLabel}>{t({ es: 'Soporte disponible', en: 'Support available' })}</div>
          </div>
        </div>

       
      </div>
            </section>

            <Modal
                isOpen={isContactModalOpen}
                onClose={closeContactModal}
                title={t({ es: 'Contáctanos', en: 'Contact us' })}
            >
                <ContactForm
                    isModal={true}
                    onSuccess={closeContactModal}
                />
            </Modal>
        </>
    );
};

export default WhyChooseUs;