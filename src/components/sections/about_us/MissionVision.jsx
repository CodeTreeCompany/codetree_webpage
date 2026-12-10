// src/components/sections/about_us/MissionVision.jsx
// Mission & vision as one centered statement over a moving aurora, surrounded by
// floating glass 3D objects:
// - the objects gather in the center and spread out as the section scrolls in
// - hovering an object flips it to show a short phrase
// - Misión / Visión alternate in an endless loop (a click restarts the countdown)
import React, { useEffect, useRef, useState } from 'react';
import {
  FaBullseye,
  FaRocket,
  FaCogs,
  FaChartLine,
  FaGlobeAmericas,
  FaLightbulb,
  FaShieldAlt,
  FaHandshake,
} from 'react-icons/fa';
import styles from './MissionVision.module.css';
import { useLang } from '../../../i18n/LanguageContext';

const CYCLE_MS = 6500;

const STATEMENTS = [
  {
    key: 'mision',
    label: { es: 'Misión', en: 'Mission' },
    title: {
      es: ['Convertimos los problemas de tu negocio', 'en software que funciona'],
      en: ['We turn your business problems', 'into software that works'],
    },
    text: {
      es: 'Desarrollamos soluciones tecnológicas eficientes, seguras y escalables que optimizan procesos, reducen costos y generan valor real para nuestros clientes.',
      en: 'We build efficient, secure and scalable technology solutions that streamline processes, cut costs and create real value for our clients.',
    },
    hue: '#10b981',
    hue2: '#06b6d4',
  },
  {
    key: 'vision',
    label: { es: 'Visión', en: 'Vision' },
    title: {
      es: ['Ser la referencia tecnológica', 'de Latinoamérica y el Caribe'],
      en: ['To be the technology benchmark', 'of Latin America and the Caribbean'],
    },
    text: {
      es: 'Ser una empresa líder en desarrollo de software, innovación tecnológica y soluciones inteligentes basadas en datos y automatización.',
      en: 'To be a leading company in software development, technology innovation and smart solutions built on data and automation.',
    },
    hue: '#6366f1',
    hue2: '#a855f7',
  },
];

// Spread position (% of the stage), depth, tilt and the phrase on the back
const OBJECTS = [
  { Icon: FaBullseye, mx: 14, my: 8, x: 9, y: 16, z: 60, r: -14, size: 1.1, back: { es: 'Objetivos claros', en: 'Clear goals' }, c: '#10b981' },
  { Icon: FaRocket, mx: 86, my: 8, x: 88, y: 14, z: 30, r: 12, size: 1, back: { es: 'Lanzamos rápido', en: 'We ship fast' }, c: '#6366f1' },
  { Icon: FaCogs, mx: 12, my: 92, x: 6, y: 72, z: 20, r: 10, size: 0.9, back: { es: 'Procesos optimizados', en: 'Optimised processes' }, c: '#f59e0b' },
  { Icon: FaChartLine, mx: 88, my: 92, x: 92, y: 70, z: 70, r: -10, size: 1.15, back: { es: 'Resultados medibles', en: 'Measurable results' }, c: '#3b82f6' },
  { Icon: FaGlobeAmericas, mx: 38, my: 94, x: 22, y: 86, z: 40, r: 8, size: 0.85, back: { es: 'Alcance regional', en: 'Regional reach' }, c: '#06b6d4' },
  { Icon: FaLightbulb, mx: 62, my: 6, x: 78, y: 87, z: 10, r: -6, size: 0.8, back: { es: 'Innovación', en: 'Innovation' }, c: '#eab308' },
  { Icon: FaShieldAlt, x: 27, y: 11, z: 0, r: 6, size: 0.75, back: { es: 'Seguridad', en: 'Security' }, c: '#ef4444' },
  { Icon: FaHandshake, x: 73, y: 10, z: 20, r: -8, size: 0.8, back: { es: 'Confianza', en: 'Trust' }, c: '#a855f7' },
];

const MissionVision = () => {
  const { t } = useLang();
  const stageRef = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  // Spread the objects out as the section scrolls into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the stage top touches the bottom of the screen, 1 once it is well in view
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      el.style.setProperty('--spread', p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Endless loop between mission and vision
  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % STATEMENTS.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [active, inView]);

  const st = STATEMENTS[active];

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-running={inView ? 'true' : 'false'}
      style={{ '--hue': st.hue, '--hue2': st.hue2 }}
    >
      <div className={styles.aurora} aria-hidden="true">
        <span className={styles.blobA} />
        <span className={styles.blobB} />
        <span className={styles.blobC} />
      </div>

      <div className={styles.objects}>
        {OBJECTS.map((o, i) => (
          <div
            key={o.c}
            className={styles.slot}
            style={{ '--x': o.x, '--y': o.y, '--mx': o.mx ?? o.x, '--my': o.my ?? o.y, '--z': `${o.z}px`, '--r': `${o.r}deg`, '--s': o.size, '--i': i, '--c': o.c }}
          >
            <div className={styles.bob}>
              <div className={styles.tile} key={`${o.c}-${active}`} tabIndex={0} aria-label={t(o.back)}>
                <span className={`${styles.face} ${styles.front}`}>
                  <o.Icon />
                </span>
                <span className={`${styles.face} ${styles.back}`}>{t(o.back)}</span>
                <span className={styles.edge} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.switch} role="tablist" aria-label={t({ es: 'Misión y visión', en: 'Mission and vision' })}>
          {STATEMENTS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.pill} ${i === active ? styles.pillOn : ''}`}
              onClick={() => setActive(i)}
            >
              {t(s.label)}
              {i === active && inView && (
                <i key={`p-${active}`} className={styles.pillProgress} style={{ '--ms': `${CYCLE_MS}ms` }} />
              )}
            </button>
          ))}
        </div>

        <div className={styles.statement} key={st.key}>
          <h2 className={styles.title}>
            {t(st.title).map((line, li) => (
              <span key={line} className={styles.line} style={{ '--l': li }}>
                {line.split(' ').map((w, wi) => (
                  <span key={`${w}-${wi}`} className={styles.word} style={{ '--w': li * 6 + wi }}>
                    {w}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className={styles.text}>{t(st.text)}</p>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
