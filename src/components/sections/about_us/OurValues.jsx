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

const STEP_MS = 4800;

const PILLARS = [
  {
    key: 'pensamos',
    label: 'Cómo pensamos',
    color: '#10b981',
    values: [
      {
        title: 'Innovación con propósito',
        description: 'Creamos tecnología que genera impacto real en la sociedad y los negocios.',
        practice: 'Solo proponemos tecnología nueva cuando resuelve tu problema mejor.',
        Icon: FaLightbulb,
      },
      {
        title: 'Pasión por la tecnología',
        description: 'Disfrutamos lo que hacemos y buscamos siempre mejorar.',
        practice: 'Cuidamos los detalles que otros pasan por alto.',
        Icon: FaHeart,
      },
      {
        title: 'Aprendizaje continuo',
        description: 'Nos adaptamos a nuevas tecnologías y tendencias del mercado.',
        practice: 'Tu software no se queda atrás cuando cambia el mercado.',
        Icon: FaBook,
      },
    ],
  },
  {
    key: 'trabajamos',
    label: 'Cómo trabajamos',
    color: '#06b6d4',
    values: [
      {
        title: 'Calidad y excelencia',
        description: 'Entregamos software robusto, probado y alineado a estándares modernos.',
        practice: 'Pruebas y revisiones de código en cada cambio, no al final.',
        Icon: FaStar,
      },
      {
        title: 'Trabajo en equipo',
        description: 'Fomentamos la colaboración y el respeto entre todos los miembros.',
        practice: 'Trabajas con un equipo que se comunica contigo, no con intermediarios.',
        Icon: FaUsers,
      },
      {
        title: 'Compromiso',
        description: 'Cumplimos lo prometido con responsabilidad y enfoque en resultados.',
        practice: 'Plazos claros y avances visibles en cada entrega.',
        Icon: FaHandshake,
      },
    ],
  },
  {
    key: 'cuidamos',
    label: 'Cómo te cuidamos',
    color: '#6366f1',
    values: [
      {
        title: 'Ética profesional',
        description: 'Actuamos con transparencia, responsabilidad y compromiso en cada proyecto.',
        practice: 'Precios y alcances claros desde el primer día.',
        Icon: FaBalanceScale,
      },
      {
        title: 'Seguridad y privacidad',
        description: 'Protegemos los datos y garantizamos la confidencialidad de nuestros clientes.',
        practice: 'Tus datos y los de tus clientes, protegidos por diseño.',
        Icon: FaShieldAlt,
      },
      {
        title: 'Orientación al cliente',
        description: 'Diseñamos soluciones centradas en las necesidades reales del usuario.',
        practice: 'Partimos de tu problema, no de la tecnología de moda.',
        Icon: FaBullseye,
      },
    ],
  },
];

const FLAT = PILLARS.flatMap((p, pi) => p.values.map((v, vi) => ({ ...v, pi, vi })));

const STATS = [
  { n: '9', text: 'valores que guían cada línea de código' },
  { n: '3', text: 'pilares: cómo pensamos, trabajamos y te cuidamos' },
  { n: '1', text: 'objetivo: resolver el problema de tu negocio' },
];

const OurValues = () => {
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
        <span className={styles.eyebrow}>Nuestros valores</span>
        <h2 className={styles.heading}>Lo que nos guía al resolver tu problema</h2>

        <div className={styles.tabs} role="tablist" aria-label="Pilares">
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
              {p.label}
            </button>
          ))}
          <span className={styles.underline} style={{ '--n': pi }} aria-hidden="true" />
        </div>

        <ul className={styles.list} key={pillar.key}>
          {pillar.values.map((v, i) => {
            const on = i === vi;
            return (
              <li key={v.title} className={`${styles.item} ${on ? styles.itemOn : ''}`} style={{ '--k': i }}>
                <button type="button" className={styles.itemHead} aria-expanded={on} onClick={() => goTo(pi, i)}>
                  <span className={styles.itemIcon}>
                    <v.Icon />
                  </span>
                  <span className={styles.itemTitle}>{v.title}</span>
                </button>
                <div className={styles.itemBody}>
                  <div>
                    <p className={styles.itemText}>{v.description}</p>
                    <p className={styles.practice}>
                      <strong>En la práctica:</strong> {v.practice}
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
                    key={`${p.key}-${v.title}`}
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
          <span>{pillar.label}</span>
          <strong>{FLAT[step].title}</strong>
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
            <span className={styles.statText}>{s.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurValues;
