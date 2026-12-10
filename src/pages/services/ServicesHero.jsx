// src/pages/services/ServicesHero.jsx
// Scroll story (sticky stage inside a tall wrapper):
//   a: 0→1  dashboard rises out of the dark and flattens
//   z: 0→1  the big leaf grows until it fills the screen (zoom through)
//   c: 0→1  the sky behind it shows the closing statement
import React, { useEffect, useRef } from 'react';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import Leaf from './Leaf';
import styles from './ServicesHero.module.css';

const ramp = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));

const ServicesHero = ({ onExplore, onContact }) => {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      el.style.setProperty('--a', (0.35 + 0.65 * ramp(p, 0, 0.22)).toFixed(3));
      el.style.setProperty('--z', ramp(p, 0.28, 0.72).toFixed(3));
      el.style.setProperty('--c', ramp(p, 0.68, 0.9).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={wrapRef} className={styles.wrap}>
      <div className={styles.sticky}>
        <div className={styles.dark} />
        <div className={styles.sky}>
          <span className={styles.cloudA} />
          <span className={styles.cloudB} />
          <span className={styles.cloudC} />
        </div>

        <Leaf className={`${styles.leaf} ${styles.leafSmall}`} />
        <Leaf className={`${styles.leaf} ${styles.leafMid}`} tone="light" />
        <Leaf className={`${styles.leaf} ${styles.leafTiny}`} tone="light" />
        <Leaf className={`${styles.leaf} ${styles.leafFall}`} />
        <Leaf className={`${styles.leaf} ${styles.leafBig}`} />

        <div className={styles.intro}>
          <span className={styles.badge}>Servicios CodeTree</span>
          <h1 className={styles.title}>
            Convierte tus problemas
            <br />
            en soluciones
          </h1>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={onExplore}>
              Ver servicios <FaArrowDown />
            </button>
            <button type="button" className={styles.secondary} onClick={onContact}>
              Contáctanos <FaArrowRight />
            </button>
          </div>
        </div>

        {/* illustrative dashboard */}
        <div className={styles.dash} aria-hidden="true">
          <div className={styles.dashBar}>
            <span className={styles.logo}>
              <i />
              <i />
              <i />
              CodeTree
            </span>
            <span className={styles.pill}>Resumen</span>
            <span className={styles.ghost} />
            <span className={styles.ghost} />
            <span className={styles.avatar} />
          </div>
          <div className={styles.dashGrid}>
            <div className={styles.kpi}>
              <small>Ventas del mes</small>
              <strong>$128,430</strong>
              <em className={styles.up}>+12.3%</em>
              <span className={styles.heat}>
                {Array.from({ length: 36 }, (_, i) => (
                  <i key={i} style={{ '--o': ((i * 29) % 10) / 10 }} />
                ))}
              </span>
            </div>
            <div className={styles.kpi}>
              <small>Tiempo ahorrado</small>
              <strong>24.5%</strong>
              <em className={styles.down}>−8 h/sem en tareas manuales</em>
            </div>
            <div className={styles.ringCard}>
              <small>Pedidos</small>
              <span className={styles.donut}>
                <b>3151</b>
              </span>
            </div>
            <div className={styles.barCard}>
              <small>Clientes nuevos</small>
              <span className={styles.bars}>
                {[30, 52, 40, 70, 48, 86, 60, 94, 66, 78, 50, 88].map((h, i) => (
                  <i key={i} style={{ '--h': `${h}%`, '--i': i }} />
                ))}
              </span>
            </div>
            <div className={styles.globeCard}>
              <small>Alcance</small>
              <Leaf className={styles.globe} />
            </div>
          </div>
        </div>

        <div className={styles.outro}>
          <h2>
            Un solo equipo.
            <br />
            Todas las soluciones.
          </h2>
          <p>Diez servicios para resolver los problemas que frenan tu negocio.</p>
        </div>

        <span className={styles.hint} aria-hidden="true">
          <i />
        </span>
      </div>
    </section>
  );
};

export default ServicesHero;
