// src/components/sections/how_we_work/HowWeWork.jsx
// "Metodología de Trabajo": a winding road with the 6 steps placed along it.
// The car drives along the real road path (getPointAtLength), turns with the curves,
// stops at each step and loops back to the start forever. A click jumps to a step.
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  FaClipboardList,
  FaProjectDiagram,
  FaFileSignature,
  FaCodeBranch,
  FaVial,
  FaRocket,
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';
import styles from './HowWeWork.module.css';
import { useLang } from '../../../i18n/LanguageContext';

const STEP_MS = 5200;
const DRIVE_MS = 1100;
const ROAD = 'M 30 170 C 170 40, 300 40, 420 130 S 640 236, 770 140 S 1000 40, 1170 120';
// the car parks just before each marker so the step number stays visible
const PARK = 0.035;
// where each step sits along the road (fraction of its length)
const STOPS = [0.07, 0.24, 0.41, 0.58, 0.76, 0.93];

const STEPS = [
  {
    id: 0,
    number: "01",
    title: { es: 'Requisitos', en: 'Requirements' },
    icon: FaClipboardList,
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981, #059669)",
    description: { es: 'Definimos los requerimientos del proyecto', en: 'We define the project requirements' },
    longDescription: { es: 'Realizamos entrevistas detalladas, analizamos procesos actuales, identificamos necesidades específicas y documentamos cada requisito funcional y no funcional.', en: 'We run detailed interviews, analyse current processes, identify specific needs and document every functional and non-functional requirement.' },
    keyPoints: [{ es: 'Entrevistas detalladas', en: 'Detailed interviews' }, { es: 'Análisis de procesos', en: 'Process analysis' }, { es: 'Documentación completa', en: 'Complete documentation' }]
  },
  {
    id: 1,
    number: "02",
    title: { es: 'Diseño', en: 'Design' },
    icon: FaProjectDiagram,
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #2563EB, #1D4ED8)",
    description: { es: 'Diseñamos la solución técnica', en: 'We design the technical solution' },
    longDescription: { es: 'Creamos la arquitectura del sistema, diseñamos diagramas UML, definimos la stack tecnológica y establecemos patrones de diseño.', en: 'We create the system architecture, draw UML diagrams, choose the technology stack and set the design patterns.' },
    keyPoints: [{ es: 'Arquitectura escalable', en: 'Scalable architecture' }, { es: 'Diagramas UML', en: 'UML diagrams' }, { es: 'Stack tecnológica', en: 'Technology stack' }]
  },
  {
    id: 2,
    number: "03",
    title: { es: 'Contrato', en: 'Contract' },
    icon: FaFileSignature,
    color: "#7C3AED",
    gradient: "linear-gradient(135deg, #7C3AED, #6D28D9)",
    description: { es: 'Acordamos términos y condiciones', en: 'We agree on terms and conditions' },
    longDescription: { es: 'Establecemos términos claros, definimos entregables por módulo, acordamos fechas de entrega y montos de pago por módulo completado.', en: 'We set clear terms, define deliverables per module and agree on delivery dates and payment amounts for each completed module.' },
    keyPoints: [{ es: 'Términos claros', en: 'Clear terms' }, { es: 'Entregables por módulo', en: 'Deliverables per module' }, { es: 'Pagos acordados', en: 'Agreed payments' }]
  },
  {
    id: 3,
    number: "04",
    title: { es: 'Desarrollo', en: 'Development' },
    icon: FaCodeBranch,
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    description: { es: 'Construimos módulo por módulo', en: 'We build module by module' },
    longDescription: { es: 'Desarrollamos incrementalmente, entregamos cada módulo en fecha acordada, recibimos pago por módulo completado. Para entregas urgentes aplicamos metodología \'functional first\'.', en: 'We develop incrementally, deliver each module on the agreed date and get paid per completed module. For urgent deliveries we apply a \'functional first\' approach.' },
    keyPoints: [{ es: 'Desarrollo por módulos', en: 'Modular development' }, { es: 'Entregas continuas', en: 'Continuous delivery' }, "Functional first"]
  },
  {
    id: 4,
    number: "05",
    title: "Testing",
    icon: FaVial,
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444, #DC2626)",
    description: { es: 'Aseguramos calidad total', en: 'We ensure total quality' },
    longDescription: { es: 'Realizamos pruebas unitarias, pruebas de integración, pruebas de interfaz, aseguramos que no haya breaking changes y garantizamos sistema 100% funcional.', en: 'We run unit, integration and interface tests, make sure there are no breaking changes and guarantee a 100% working system.' },
    keyPoints: [{ es: 'Pruebas unitarias', en: 'Unit tests' }, { es: 'Integración perfecta', en: 'Seamless integration' }, { es: '100% funcional', en: '100% working' }]
  },
  {
    id: 5,
    number: "06",
    title: { es: 'Entrega', en: 'Delivery' },
    icon: FaRocket,
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC4899, #DB2777)",
    description: { es: 'Entregamos y escalamos', en: 'We deliver and scale' },
    longDescription: { es: 'Implementamos buenas prácticas, estándares de codificación, documentación técnica, aseguramos escalabilidad y facilitamos mantenimiento futuro.', en: 'We apply best practices, coding standards and technical documentation, ensure scalability and make future maintenance easy.' },
    keyPoints: [{ es: 'Código de calidad', en: 'Quality code' }, { es: 'Buenas prácticas', en: 'Best practices' }, { es: 'Escalabilidad', en: 'Scalability' }]
  }
];

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const HowWeWork = () => {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const carRef = useRef(null);
  const posRef = useRef(STOPS[0] - PARK);
  const rafRef = useRef(0);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [marks, setMarks] = useState([]);

  // place the step markers on the road
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    setMarks(STOPS.map((f) => path.getPointAtLength(len * f)));
  }, []);

  const placeCar = (f) => {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const len = path.getTotalLength();
    const p = path.getPointAtLength(len * f);
    const q = path.getPointAtLength(Math.min(len, len * f + 1));
    const r = path.getPointAtLength(Math.max(0, len * f - 1));
    const ang = (Math.atan2(q.y - r.y, q.x - r.x) * 180) / Math.PI;
    car.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang})`);
    car.style.opacity = Math.min(1, f / 0.03, (1 - f) / 0.03);
  };

  useLayoutEffect(() => {
    placeCar(posRef.current);
  }, []);

  // drive to the active step (back to the start after the last one)
  useEffect(() => {
    const from = posRef.current;
    const to = STOPS[active] - PARK;
    if (from === to) return undefined;
    // after the last step the car drives off the end and comes back in at the start
    const dist = to > from ? to - from : 1 - from + to;
    const t0 = performance.now();
    const dur = DRIVE_MS * (0.6 + dist * 2.2);
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      let f = from + dist * ease(k);
      if (f > 1) f -= 1;
      posRef.current = k < 1 ? f : to;
      placeCar(posRef.current);
      if (k < 1) rafRef.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // endless loop
  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView]);

  const go = (i) => setActive((i + STEPS.length) % STEPS.length);
  const step = STEPS[active];
  const Icon = step.icon;

  return (
    <section ref={sectionRef} className={styles.howWeWork} style={{ '--sc': step.color }}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>{t({ es: 'Metodología de Trabajo', en: 'How We Work' })}</span>
          <h2 className={styles.title}>
            {t({ es: 'Nuestro camino hacia el', en: 'Our road to' })} <span className={styles.gradientText}>{t({ es: 'éxito', en: 'success' })}</span>
          </h2>
          <p className={styles.subtitle}>
            {t({ es: 'Seis pasos claros, desde tu problema hasta el software funcionando', en: 'Six clear steps, from your problem to working software' })}
          </p>
        </div>

        <div className={styles.road}>
          <svg viewBox="0 0 1200 260" className={styles.roadSvg} role="img" aria-label={t({ es: 'Pasos de nuestra metodología', en: 'Steps of our methodology' })}>
            <path d={ROAD} className={styles.roadEdge} />
            <path ref={pathRef} d={ROAD} className={styles.roadBody} />
            <path d={ROAD} className={styles.roadLine} />
            {marks.map((m, i) => {
              const s = STEPS[i];
              const on = i === active;
              const done = i < active;
              return (
                <g
                  key={s.id}
                  className={`${styles.mark} ${on ? styles.markOn : ''} ${done ? styles.markDone : ''}`}
                  transform={`translate(${m.x} ${m.y})`}
                  onClick={() => go(i)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${t({ es: 'Paso', en: 'Step' })} ${s.number}: ${t(s.title)}`}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go(i)}
                  style={{ '--mc': s.color }}
                >
                  <circle r="30" className={styles.markHalo} />
                  <circle r="20" className={styles.markRing} />
                  <circle r="14" className={styles.markDot} />
                  <text y="4.5" textAnchor="middle" className={styles.markNum}>
                    {s.number}
                  </text>
                  <text y={m.y > 130 ? 50 : -38} textAnchor="middle" className={styles.markLabel}>
                    {t(s.title)}
                  </text>
                </g>
              );
            })}
            <g ref={carRef} className={styles.car}>
              <g transform="translate(-22 -12)">
                <rect x="2" y="2" width="40" height="20" rx="7" className={styles.carBody} />
                <rect x="20" y="5" width="12" height="14" rx="3" className={styles.carGlass} />
                <rect x="6" y="5" width="8" height="14" rx="3" className={styles.carGlass} />
                <circle cx="42" cy="7" r="2" className={styles.carLight} />
                <circle cx="42" cy="17" r="2" className={styles.carLight} />
              </g>
            </g>
          </svg>
        </div>

        <div className={styles.panel}>
          <div className={styles.card} key={step.id}>
            <div className={styles.cardHead} style={{ background: step.gradient }}>
              <span className={styles.cardIcon}>
                <Icon />
              </span>
              <div>
                <span className={styles.cardStep}>
                  {t({ es: 'Paso', en: 'Step' })} {step.number} {t({ es: 'de', en: 'of' })} 06
                </span>
                <h3 className={styles.cardTitle}>{t(step.title)}</h3>
              </div>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.cardLead}>{t(step.description)}</p>
              <p className={styles.cardText}>{t(step.longDescription)}</p>
              <ul className={styles.points}>
                {step.keyPoints.map((pt) => (
                  <li key={pt.es}>
                    <FaCheckCircle style={{ color: step.color }} /> {t(pt)}
                  </li>
                ))}
              </ul>
            </div>
            {inView && <i key={`bar-${active}`} className={styles.bar} style={{ '--ms': `${STEP_MS}ms` }} />}
          </div>

          <div className={styles.side}>
            <ol className={styles.list}>
              {STEPS.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`${styles.item} ${i === active ? styles.itemOn : ''}`}
                    style={{ '--mc': s.color }}
                    onClick={() => go(i)}
                    aria-current={i === active ? 'step' : undefined}
                  >
                    <span className={styles.itemNum}>{s.number}</span>
                    <s.icon className={styles.itemIcon} />
                    {t(s.title)}
                  </button>
                </li>
              ))}
            </ol>
            <div className={styles.nav}>
              <button type="button" className={styles.navBtn} onClick={() => go(active - 1)}>
                <FaArrowLeft /> {t({ es: 'Anterior', en: 'Previous' })}
              </button>
              <button type="button" className={styles.navBtn} onClick={() => go(active + 1)}>
                {t({ es: 'Siguiente', en: 'Next' })} <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
