// src/components/sections/about_us/OurValues.jsx
// Values as a 3-layer isometric platform (one layer per pillar) lit by a beam:
// - the 9 values are grouped in 3 pillars; each pillar is one layer of the stack
// - the active pillar's layer lifts and the stack opens up; its 3 values stand
//   on it as glass tiles and the active one rises into the beam
// - pillar tabs with a sliding underline, an accordion of the pillar's values
// - auto-advances through all 9 values in an endless loop (click restarts the countdown)
import React, { useEffect, useRef, useState } from 'react';
import {
  FaLightbulb,
  FaHeart,
  FaBook,
  FaStar,
  FaUsers,
  FaHandshake,
  FaBalanceScale,
  FaShieldAlt,
  FaBullseye,
} from 'react-icons/fa';
import styles from './OurValues.module.css';
import { useLang } from '../../../i18n/LanguageContext';

const STEP_MS = 4800;

const PILLARS = [
  {
    key: 'pensamos',
    label: { es: 'Cómo pensamos', en: 'How we think' },
    color: '#10b981',
    values: [
      {
        title: { es: 'Innovación con propósito', en: 'Innovation with purpose' },
        description: { es: 'Creamos tecnología que genera impacto real en la sociedad y los negocios.', en: 'We create technology with real impact on society and business.' },
        practice: { es: 'Solo proponemos tecnología nueva cuando resuelve tu problema mejor.', en: 'We only propose new technology when it solves your problem better.' },
        Icon: FaLightbulb,
      },
      {
        title: { es: 'Pasión por la tecnología', en: 'Passion for technology' },
        description: { es: 'Disfrutamos lo que hacemos y buscamos siempre mejorar.', en: 'We enjoy what we do and always look to improve.' },
        practice: { es: 'Cuidamos los detalles que otros pasan por alto.', en: 'We care for the details others overlook.' },
        Icon: FaHeart,
      },
      {
        title: { es: 'Aprendizaje continuo', en: 'Continuous learning' },
        description: { es: 'Nos adaptamos a nuevas tecnologías y tendencias del mercado.', en: 'We adapt to new technologies and market trends.' },
        practice: { es: 'Tu software no se queda atrás cuando cambia el mercado.', en: 'Your software does not fall behind when the market changes.' },
        Icon: FaBook,
      },
    ],
  },
  {
    key: 'trabajamos',
    label: { es: 'Cómo trabajamos', en: 'How we work' },
    color: '#06b6d4',
    values: [
      {
        title: { es: 'Calidad y excelencia', en: 'Quality and excellence' },
        description: { es: 'Entregamos software robusto, probado y alineado a estándares modernos.', en: 'We deliver robust, tested software aligned with modern standards.' },
        practice: { es: 'Pruebas y revisiones de código en cada cambio, no al final.', en: 'Tests and code reviews on every change, not at the end.' },
        Icon: FaStar,
      },
      {
        title: { es: 'Trabajo en equipo', en: 'Teamwork' },
        description: { es: 'Fomentamos la colaboración y el respeto entre todos los miembros.', en: 'We foster collaboration and respect among every team member.' },
        practice: { es: 'Trabajas con un equipo que se comunica contigo, no con intermediarios.', en: 'You work with a team that talks to you directly, not through middlemen.' },
        Icon: FaUsers,
      },
      {
        title: { es: 'Compromiso', en: 'Commitment' },
        description: { es: 'Cumplimos lo prometido con responsabilidad y enfoque en resultados.', en: 'We deliver what we promise, responsibly and focused on results.' },
        practice: { es: 'Plazos claros y avances visibles en cada entrega.', en: 'Clear deadlines and visible progress in every delivery.' },
        Icon: FaHandshake,
      },
    ],
  },
  {
    key: 'cuidamos',
    label: { es: 'Cómo te cuidamos', en: 'How we look after you' },
    color: '#6366f1',
    values: [
      {
        title: { es: 'Ética profesional', en: 'Professional ethics' },
        description: { es: 'Actuamos con transparencia, responsabilidad y compromiso en cada proyecto.', en: 'We act with transparency, responsibility and commitment on every project.' },
        practice: { es: 'Precios y alcances claros desde el primer día.', en: 'Clear prices and scope from day one.' },
        Icon: FaBalanceScale,
      },
      {
        title: { es: 'Seguridad y privacidad', en: 'Security and privacy' },
        description: { es: 'Protegemos los datos y garantizamos la confidencialidad de nuestros clientes.', en: 'We protect data and guarantee our clients’ confidentiality.' },
        practice: { es: 'Tus datos y los de tus clientes, protegidos por diseño.', en: 'Your data and your customers’ data, protected by design.' },
        Icon: FaShieldAlt,
      },
      {
        title: { es: 'Orientación al cliente', en: 'Customer focus' },
        description: { es: 'Diseñamos soluciones centradas en las necesidades reales del usuario.', en: 'We design solutions around users’ real needs.' },
        practice: { es: 'Partimos de tu problema, no de la tecnología de moda.', en: 'We start from your problem, not from the trendy technology.' },
        Icon: FaBullseye,
      },
    ],
  },
];

const FLAT = PILLARS.flatMap((p, pi) => p.values.map((v, vi) => ({ ...v, pi, vi })));

const STATS = [
  { n: '9', text: { es: 'valores que guían cada línea de código', en: 'values that guide every line of code' } },
  { n: '3', text: { es: 'pilares: cómo pensamos, trabajamos y te cuidamos', en: 'pillars: how we think, work and look after you' } },
  { n: '1', text: { es: 'objetivo: resolver el problema de tu negocio', en: 'goal: solving your business problem' } },
];

const OurValues = () => {
  const { t } = useLang();
  const rootRef = useRef(null);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Endless loop through all values
  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setStep((s) => (s + 1) % FLAT.length), STEP_MS);
    return () => clearTimeout(id);
  }, [step, inView]);

  const { pi, vi } = FLAT[step];
  const pillar = PILLARS[pi];
  const goTo = (p, v = 0) => setStep(p * 3 + v);

  return (
    <div
      ref={rootRef}
      className={styles.panel}
      data-running={inView ? 'true' : 'false'}
      data-pillar={pi}
      style={{ '--pc': pillar.color }}
    >
      <div className={styles.copy}>
        <span className={styles.eyebrow}>{t({ es: 'Nuestros valores', en: 'Our values' })}</span>
        <h2 className={styles.heading}>
          {t({ es: 'Lo que nos guía al resolver tu problema', en: 'What guides us when we solve your problem' })}
        </h2>

        <div className={styles.tabs} role="tablist" aria-label={t({ es: 'Pilares', en: 'Pillars' })}>
          {PILLARS.map((p, i) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={i === pi}
              className={`${styles.tab} ${i === pi ? styles.tabOn : ''}`}
              style={{ '--tc': p.color }}
              onClick={() => goTo(i)}
            >
              {t(p.label)}
            </button>
          ))}
          <span className={styles.underline} style={{ '--n': pi }} aria-hidden="true" />
        </div>

        <ul className={styles.list} key={pillar.key}>
          {pillar.values.map((v, i) => {
            const on = i === vi;
            return (
              <li key={v.title.es} className={`${styles.item} ${on ? styles.itemOn : ''}`} style={{ '--k': i }}>
                <button type="button" className={styles.itemHead} aria-expanded={on} onClick={() => goTo(pi, i)}>
                  <span className={styles.itemIcon}>
                    <v.Icon />
                  </span>
                  <span className={styles.itemTitle}>{t(v.title)}</span>
                </button>
                <div className={styles.itemBody}>
                  <div>
                    <p className={styles.itemText}>{t(v.description)}</p>
                    <p className={styles.practice}>
                      <strong>{t({ es: 'En la práctica:', en: 'In practice:' })}</strong> {t(v.practice)}
                    </p>
                  </div>
                </div>
                {on && inView && (
                  <i key={`bar-${step}`} className={styles.bar} style={{ '--ms': `${STEP_MS}ms` }} />
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.glow} />
        <div className={styles.beam} />
        <div className={styles.iso}>
          {PILLARS.map((p, li) => (
            <div
              key={p.key}
              className={`${styles.layer} ${li === pi ? styles.layerOn : ''} ${li < pi ? styles.layerBelow : ''}`}
              style={{ '--li': li, '--lc': p.color, '--lift': li < pi ? 0 : li === pi ? 1 : 2 }}
            >
              <div className={styles.slabTop}>
                <span className={styles.slabGrid} />
                <span className={styles.slabCore} />
              </div>
              <div className={styles.sideA} />
              <div className={styles.sideB} />
              {li === pi &&
                p.values.map((v, i) => (
                  <div
                    key={`${p.key}-${v.title.es}`}
                    className={`${styles.post} ${i === vi ? styles.postOn : ''}`}
                    style={{ '--pi': i }}
                  >
                    <div className={styles.billboard}>
                      <span className={styles.tile}>
                        <v.Icon />
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
        <div className={styles.caption} key={step}>
          <span>{t(pillar.label)}</span>
          <strong>{t(FLAT[step].title)}</strong>
        </div>
        <span className={styles.dot} style={{ '--x': '12%', '--y': '22%', '--d': '0s' }} />
        <span className={styles.dot} style={{ '--x': '84%', '--y': '30%', '--d': '-2s' }} />
        <span className={styles.dot} style={{ '--x': '20%', '--y': '78%', '--d': '-4s' }} />
        <span className={styles.dot} style={{ '--x': '78%', '--y': '82%', '--d': '-1s' }} />
        <span className={styles.dot} style={{ '--x': '50%', '--y': '10%', '--d': '-3s' }} />
      </div>

      <div className={styles.stats}>
        {STATS.map((s) => (
          <div key={s.n} className={styles.stat}>
            <span className={styles.statN}>{s.n}</span>
            <span className={styles.statText}>{t(s.text)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurValues;
