// Scroll story (sticky stage inside a tall wrapper):
//   a: 0→1  dashboard rises out of the dark and flattens
//   z: 0→1  the big leaf grows until it fills the screen (zoom through)
//   c: 0→1  the sky behind it shows the closing statement
import { useEffect, useRef } from 'react';
import { subscribeScrollFrame } from '../../utils/scrollFrame';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import Leaf from './Leaf';
import styles from './ServicesHero.module.css';
import { useLang } from '../../i18n/lang';

const ramp = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

const ServicesHero = ({ onExplore, onContact }: { onExplore: () => void; onContact: () => void }) => {
  const { t } = useLang();
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    let last = -1;
    // Phones cross the section in one or two swipes: the leaf answers the first one
    const phone = window.matchMedia('(max-width: 900px)').matches;
    const [leafFrom, leafTo, endFrom, endTo] = phone ? [0.02, 0.5, 0.45, 0.65] : [0.28, 0.72, 0.68, 0.9];
    return subscribeScrollFrame(
      () => {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - window.innerHeight);
        return Math.min(1, Math.max(0, -r.top / span));
      },
      (p) => {
        const k = Math.round(p * 1000);
        if (k === last) return; // nothing changed, skip the style write
        last = k;
        el.style.setProperty('--a', (0.35 + 0.65 * ramp(p, 0, 0.22)).toFixed(3));
        el.style.setProperty('--z', ramp(p, leafFrom, leafTo).toFixed(3));
        el.style.setProperty('--c', ramp(p, endFrom, endTo).toFixed(3));
      }
    );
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
          <span className={styles.badge}>{t({ es: 'Servicios CodeTree', en: 'CodeTree Services' })}</span>
          <h1 className={styles.title}>
            {t({ es: 'Convierte tus problemas', en: 'Turn your problems' })}
            <br />
            {t({ es: 'en soluciones', en: 'into solutions' })}
          </h1>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={onExplore}>
              {t({ es: 'Ver servicios', en: 'View services' })} <FaArrowDown />
            </button>
            <button type="button" className={styles.secondary} onClick={onContact}>
              {t({ es: 'Contáctanos', en: 'Contact us' })} <FaArrowRight />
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
            <span className={styles.pill}>{t({ es: 'Resumen', en: 'Overview' })}</span>
            <span className={styles.ghost} />
            <span className={styles.ghost} />
            <span className={styles.avatar} />
          </div>
          <div className={styles.dashGrid}>
            <div className={styles.kpi}>
              <small>{t({ es: 'Ventas del mes', en: 'Monthly sales' })}</small>
              <strong>$128,430</strong>
              <em className={styles.up}>+12.3%</em>
              <span className={styles.heat}>
                {Array.from({ length: 36 }, (_, i) => (
                  <i key={i} style={{ '--o': ((i * 29) % 10) / 10 }} />
                ))}
              </span>
            </div>
            <div className={styles.kpi}>
              <small>{t({ es: 'Tiempo ahorrado', en: 'Time saved' })}</small>
              <strong>24.5%</strong>
              <em className={styles.down}>−8 h/{t({ es: 'sem en tareas manuales', en: 'wk on manual tasks' })}</em>
            </div>
            <div className={styles.ringCard}>
              <small>{t({ es: 'Pedidos', en: 'Orders' })}</small>
              <span className={styles.donut}>
                <b>3151</b>
              </span>
            </div>
            <div className={styles.barCard}>
              <small>{t({ es: 'Clientes nuevos', en: 'New customers' })}</small>
              <span className={styles.bars}>
                {[30, 52, 40, 70, 48, 86, 60, 94, 66, 78, 50, 88].map((h, i) => (
                  <i key={i} style={{ '--h': `${h}%`, '--i': i }} />
                ))}
              </span>
            </div>
            <div className={styles.globeCard}>
              <small>{t({ es: 'Alcance', en: 'Reach' })}</small>
              <Leaf className={styles.globe} />
            </div>
          </div>
        </div>

        <div className={styles.outro}>
          <h2>
            {t({ es: 'Un solo equipo.', en: 'One team.' })}
            <br />
            {t({ es: 'Todas las soluciones.', en: 'Every solution.' })}
          </h2>
          <p>{t({ es: 'Diez servicios para resolver los problemas que frenan tu negocio.', en: 'Ten services to solve the problems holding your business back.' })}</p>
        </div>

        <span className={styles.hint} aria-hidden="true">
          <i />
        </span>
      </div>
    </section>
  );
};

export default ServicesHero;
