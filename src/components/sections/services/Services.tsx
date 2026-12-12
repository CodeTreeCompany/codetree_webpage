// Home services: a giant headline with a tilted collage of illustrated cards and
// devices in front of it (page, tablet with a lit pixel grid, phone). The phone
// swaps for each service, its tags pop around the collage, and the services loop
// endlessly. Each service shows the problem it solves first.
import { useEffect, useState, type CSSProperties } from 'react';
import { FaArrowRight, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { localizeServices, FEATURED_IDS } from '../../../data/services_data';
import styles from './Services.module.css';
import { useInView } from '../../../utils/useInView';
import { useLang, type Lang, type Pair } from '../../../i18n/lang';

const STEP_MS = 5600;

type Screen = 'code' | 'flow' | 'data';

const EXTRA: Record<number, { screen: Screen; tags: Pair<string[]> }> = {
  1: { screen: 'code', tags: { es: ['Diseño', 'Desarrollo', 'Pruebas', 'Soporte'], en: ['Design', 'Development', 'Testing', 'Support'] } },
  3: { screen: 'flow', tags: { es: ['Chatbots', 'RPA', 'Predicción', 'Flujos'], en: ['Chatbots', 'RPA', 'Forecasting', 'Workflows'] } },
  9: { screen: 'data', tags: { es: ['Dashboards', 'ETL', 'KPIs', 'Reportes'], en: ['Dashboards', 'ETL', 'KPIs', 'Reports'] } },
};

const getFeatured = (lang: Lang) => {
  const list = localizeServices(lang);
  return FEATURED_IDS.flatMap((id) => {
    const service = list.find((s) => s.id === id);
    return service ? [{ ...service, screen: EXTRA[id].screen, tags: EXTRA[id].tags[lang] }] : [];
  });
};

// Pixel grid on the tablet: shapes and a pseudo-random twinkle delay per cell
const CELLS = Array.from({ length: 70 }, (_, i) => ({
  shape: ['sq', 'ci', 'tr', 'sq', 'ci'][(i * 7) % 5],
  d: ((i * 37) % 23) / 6,
}));

// Each tag is pinned to its nearest edge, so a longer word grows inwards and never
// leaves the section, whatever the screen size or language
const TAG_SPOTS: CSSProperties[] = [
  { left: '2%', top: '24%' },
  { right: '1%', top: '20%' },
  { right: '0%', top: '66%' },
  { left: '0%', top: '78%' },
];

const PhoneScreen = ({ type }: { type: Screen }) => {
  if (type === 'code') {
    return (
      <div className={styles.scrCode}>
        {[78, 52, 66, 40, 72, 58, 34, 62].map((w, i) => (
          <span key={i} style={{ '--w': `${w}%`, '--i': i, '--in': `${(i % 3) * 10}%` }} />
        ))}
        <b className={styles.scrBtn} />
      </div>
    );
  }
  if (type === 'flow') {
    return (
      <div className={styles.scrFlow}>
        <svg viewBox="0 0 100 170">
          <path className={styles.flowPath} d="M50 22 V62 M50 62 C50 85 22 85 22 108 M50 62 C50 85 78 85 78 108 M22 108 C22 132 50 132 50 150 M78 108 C78 132 50 132 50 150" />
          <circle className={styles.flowDot} r="4">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M50 22 V62 C50 85 78 85 78 108 C78 132 50 132 50 150" />
          </circle>
          {[
            [50, 22],
            [50, 62],
            [22, 108],
            [78, 108],
            [50, 150],
          ].map(([cx, cy], i) => (
            <circle key={i} className={styles.flowNode} cx={cx} cy={cy} r="9" style={{ '--i': i }} />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div className={styles.scrData}>
      <div className={styles.donut} />
      <div className={styles.bars}>
        {[46, 72, 58, 90, 66, 80].map((h, i) => (
          <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const { t, lang } = useLang();
  const FEATURED = getFeatured(lang);
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView<HTMLElement>(0.2);

  // Endless loop through the featured services
  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % FEATURED_IDS.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView]);

  const svc = FEATURED[active];

  return (
    <section
      ref={ref}
      className={styles.services}
      data-running={inView ? 'true' : 'false'}
      data-screen={svc.screen}
      style={{ '--svc': svc.color }}
    >
      <div className={styles.inner}>
        <div className={styles.top}>
          <span className={styles.badge}>{t({ es: 'Nuestros Servicios', en: 'Our Services' })}</span>
          <p className={styles.lead}>
            {t({ es: 'Somos el equipo de tecnología de tu negocio: ', en: 'We are your business’s technology team: ' })}
            <strong>{t({ es: 'detectamos el problema', en: 'we find the problem' })}</strong>
            {t({ es: ' y lo resolvemos con software a la medida.', en: ' and solve it with custom software.' })}
          </p>
        </div>

        <div className={styles.main}>
          <div className={styles.stage} aria-hidden="true">
            <h2 className={styles.giant}>
              <span>{t({ es: 'resolvemos', en: 'we solve' })}</span>
            </h2>

            <div className={styles.collage}>
              <div className={styles.page}>
                <span className={styles.pageBar} />
                <span className={styles.pageHero} />
                <span className={styles.pageLine} style={{ '--w': '70%' }} />
                <span className={styles.pageLine} style={{ '--w': '48%' }} />
                <span className={styles.pageLine} style={{ '--w': '60%' }} />
                <span className={styles.pageDots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.pageWave} />
              </div>

              <div className={styles.tablet}>
                <div className={styles.grid}>
                  {CELLS.map((c, i) => (
                    <i key={i} className={styles[c.shape]} style={{ '--d': `${c.d}s` }} />
                  ))}
                </div>
              </div>

              <div className={styles.phone} key={svc.id}>
                <div className={styles.phoneScreen}>
                  <span className={styles.notch} />
                  <PhoneScreen type={svc.screen} />
                </div>
              </div>
            </div>

            {svc.tags.map((tag, i) => (
              <span
                key={`${svc.id}-${tag}`}
                className={styles.tag}
                style={{ ...TAG_SPOTS[i], '--i': i }}
              >
                <i />
                {tag}
              </span>
            ))}
          </div>

          <div className={styles.side}>
            <ol className={styles.list}>
              {FEATURED.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.id} className={`${styles.item} ${on ? styles.itemOn : ''}`} style={{ '--c': s.color }}>
                    <button type="button" className={styles.itemHead} aria-expanded={on} onClick={() => setActive(i)}>
                      <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={styles.itemTitle}>
                        <s.icon /> {s.title}
                      </span>
                    </button>
                    <div className={styles.itemBody}>
                      <div>
                        <p className={styles.problem}>
                          <FaExclamationTriangle /> {s.problem}
                        </p>
                        <p className={styles.fix}>
                          <FaCheckCircle /> {s.description}
                        </p>
                      </div>
                    </div>
                    {on && inView && <i key={`p-${active}`} className={styles.progress} style={{ '--ms': `${STEP_MS}ms` }} />}
                  </li>
                );
              })}
            </ol>

            <a href="/servicios" className={styles.cta}>
              {t({ es: 'Ver los 10 servicios', en: 'See all 10 services' })} <FaArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
