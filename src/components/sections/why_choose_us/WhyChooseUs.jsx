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

const AUTO_MS = 5200; // time on each step while the visitor isn't interacting

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('technology');
  const sectionRef = useRef(null);

  const advantages = {
    technology: {
      problem: "Software lento, difícil de mantener y que no crece con tu negocio.",
      solution: "Lo construimos con arquitecturas modernas y escalables, listas para crecer contigo.",
      title: "Tecnología de Vanguardia",
      icon: FaCode,
      color: "#10B981",
      points: [
        "Arquitecturas modernas y escalables (Microservicios, Serverless)",
        "Tecnologías actualizadas (React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust)",
        "Prácticas DevOps y CI/CD automatizados",
        "Infraestructura cloud-native con Docker (AWS, Azure, GCP)",
        "Seguridad implementada desde el diseño (DevSecOps)"
      ]
    },
    process: {
      problem: "Proyectos que se alargan meses sin resultados visibles.",
      solution: "Entregas semanales demostrables: ves y pruebas el avance cada semana.",
      title: "Metodología Probada",
      icon: FaChartLine,
      color: "#2563EB",
      points: [
        "Entregas incrementales con valor tangible",
        "Revisiones de código y QA riguroso",
        "Documentación técnica completa",
        "Pruebas automatizadas (Unitarias, Integración, E2E)",
        "Sprints semanales con entregas demostrables"
      ]
    },
    support: {
      problem: "Te entregan el sistema y desaparecen cuando algo falla.",
      solution: "Te acompañamos después del lanzamiento con SLA claros y soporte 24/7.",
      title: "Soporte y Confianza",
      icon: FaHeadset,
      color: "#7C3AED",
      points: [
        "Acompañamiento post-lanzamiento garantizado",
        "SLA claros y tiempos de respuesta definidos",
        "Capacitación a tu equipo incluida",
        "Disponibilidad 24/7 para emergencias",
        "Mejora continua y optimización post-entrega"
      ]
    },
    team: {
      problem: "Un solo desarrollador que no cubre todo lo que tu proyecto necesita.",
      solution: "Un equipo completo de desarrollo, QA, UX y DevOps dedicado a tu proyecto.",
      title: "Equipo Especializado",
      icon: FaUsers,
      color: "#F59E0B",
      points: [
        "Profesionales certificados y con experiencia",
        "Equipo multidisciplinario (Desarrollo, QA, UX, DevOps)",
        "Formación continua en últimas tecnologías",
        "Comunicación clara y transparente",
        "Dedicación exclusiva a tu proyecto"
      ]
    },
    value: {
      problem: "Costos ocultos y presupuestos que se disparan a mitad del proyecto.",
      solution: "Precios claros, pagos flexibles y retorno medible desde las primeras entregas.",
      title: "Valor por tu Inversión",
      icon: FaTrophy,
      color: "#EC4899",
      points: [
        "Precios competitivos sin sacrificar calidad",
        "Modelos flexibles de pago (por módulo, suscripción)",
        "ROI medible desde las primeras entregas",
        "Sin costos ocultos ni sorpresas",
        "Garantía de satisfacción"
      ]
    },
    innovation: {
      problem: "Procesos manuales que consumen el tiempo de tu equipo.",
      solution: "Automatizamos con IA para que tu equipo se enfoque en lo importante.",
      title: "Innovación Constante",
      icon: FaLightbulb,
      color: "#06B6D4",
      points: [
        "Investigación continua en nuevas tecnologías",
        "Implementación de IA y automatización inteligente",
        "Soluciones preparadas para el futuro",
        "Adaptación rápida a cambios del mercado",
        "Propiedad intelectual totalmente tuya"
      ]
    }
  };

  // Each aspect starts from a real client problem, then how we fix it
  const comparisons = [
    {
      aspect: "Tecnologías utilizadas",
      problem: "Tu sistema quedó obsoleto y nadie quiere (ni puede) mantenerlo.",
      codetree: "Tecnologías modernas y probadas: React, React Native, TypeScript, Astro, Node.js, Python, Go, Rust y Docker.",
      others: "Tecnologías obsoletas que encarecen cada cambio.",
      tags: ["React", "React Native", "TypeScript", "Astro", "Rust", "Docker"],
    },
    {
      aspect: "Metodología de trabajo",
      problem: "Pagas meses de desarrollo sin ver avances reales.",
      codetree: "Entregas semanales demostrables: pruebas el avance cada semana.",
      others: "Meses sin entregas y sorpresas al final.",
      tags: ["Scrum", "Demos semanales", "Entregas continuas"],
    },
    {
      aspect: "Calidad de código",
      problem: "Cada actualización rompe algo que antes funcionaba.",
      codetree: "Pruebas automatizadas y revisiones de código en cada cambio.",
      others: "Testing mínimo o nulo; los errores llegan a tus clientes.",
      tags: ["Tests E2E", "Code review", "CI/CD"],
    },
    {
      aspect: "Documentación",
      problem: "Si el desarrollador se va, nadie entiende el sistema.",
      codetree: "Documentación técnica y funcional completa, siempre al día.",
      others: "Inexistente o desactualizada.",
      tags: ["Técnica", "Funcional", "Siempre al día"],
    },
    {
      aspect: "Soporte post-entrega",
      problem: "Después de la entrega, nadie responde cuando algo falla.",
      codetree: "Acompañamiento garantizado con SLA claro y soporte 24/7.",
      others: "Soporte limitado o nulo después de cobrar.",
      tags: ["SLA claro", "24/7", "Capacitación"],
    },
    {
      aspect: "Seguridad",
      problem: "Tus datos y los de tus clientes están expuestos.",
      codetree: "DevSecOps, cifrado y auditorías regulares desde el diseño.",
      others: "La seguridad se agrega al final, si se agrega.",
      tags: ["DevSecOps", "Auditorías", "Cifrado"],
    },
    {
      aspect: "Escalabilidad",
      problem: "El sistema se cae justo cuando tu negocio crece.",
      codetree: "Arquitectura cloud-native con Docker que escala sola.",
      others: "Escalar es lento, costoso y reactivo.",
      tags: ["Cloud-native", "Docker", "Auto-escalado"],
    },
    {
      aspect: "Plazos de entrega",
      problem: "Las fechas de entrega se mueven una y otra vez.",
      codetree: "Hitos claros con un margen realista que sí se cumple.",
      others: "Plazos irreales y entregas tardías.",
      tags: ["Hitos claros", "Buffer realista", "Sin sorpresas"],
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
          <span className={styles.badge}>¿Por qué elegirnos?</span>
          <h2 className={styles.title}>
            Marcamos la <span className={styles.gradientText}>diferencia</span>
          </h2>
          <p className={styles.subtitle}>
            Identificamos los problemas que frenan tu negocio y los resolvemos con software que funciona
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
              <span className={styles.pfKicker}>El problema</span>
              <p>{currentAdvantage.problem}</p>
            </div>
            <span className={styles.pfArrow} style={{ color: currentAdvantage.color }} aria-hidden="true">→</span>
            <div className={styles.pfFix} style={{ '--fix-c': currentAdvantage.color }}>
              <span className={styles.pfKicker}>Cómo lo resolvemos</span>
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
            <div className={styles.statLabel}>Proyectos entregados</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>Clientes satisfechos</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>5+</div>
            <div className={styles.statLabel}>Años de experiencia</div>
          </div>
          <div className={styles.statCard} data-spotlight>
            <div className={styles.statNumber}>24/7</div>
            <div className={styles.statLabel}>Soporte disponible</div>
          </div>
        </div>

       
      </div>
            </section>

            <Modal
                isOpen={isContactModalOpen}
                onClose={closeContactModal}
                title="Contáctanos"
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