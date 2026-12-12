// Visitors per day: one line, so no legend. Move over it to read a day; the same
// numbers are in the table below it.
import { useState, type PointerEvent } from 'react';
import { useLang } from '../../i18n/lang';
import type { Day } from './api';
import styles from './Admin.module.css';

/** A round top for the axis that splits into four whole steps. */
const axisTop = (max: number) => {
  let step = 1;
  for (let i = 1; step * 4 < max; i += 1) step = [1, 2, 5][i % 3] * 10 ** Math.floor(i / 3);
  return step * 4;
};

const DailyChart = ({ daily }: { daily: Day[] }) => {
  const { t, lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const last = daily.length - 1;
  const top = axisTop(Math.max(...daily.map((d) => d.visitors)));
  const x = (i: number) => (i / last) * 100;
  const y = (value: number) => 100 - (value / top) * 100;
  const line = daily.map((d, i) => `${x(i).toFixed(2)},${y(d.visitors).toFixed(2)}`).join(' ');

  const number = (n: number) => n.toLocaleString(lang);
  const date = (day: string, weekday?: 'short') =>
    new Date(`${day}T12:00:00`).toLocaleDateString(lang, { day: 'numeric', month: 'short', weekday });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(Math.min(last, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * last))));
  };

  // The range may have become shorter since the pointer last moved
  const at = hover === null ? null : Math.min(hover, last);

  return (
    <section className={`${styles.card} ${styles.wide}`}>
      <h2>{t({ es: 'Visitantes por día', en: 'Visitors per day' })}</h2>
      <div className={styles.chart}>
        {[4, 3, 2, 1, 0].map((i) => (
          <span key={i} className={styles.grid} style={{ top: `${100 - i * 25}%` }}>
            <small>{number((top / 4) * i)}</small>
          </span>
        ))}
        <div className={styles.plot} onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setHover(null)}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={`0,100 ${line} 100,100`} className={styles.area} />
            <polyline points={line} className={styles.line} vectorEffect="non-scaling-stroke" />
          </svg>
          {at !== null && (
            <>
              <i className={styles.cross} style={{ left: `${x(at)}%` }} />
              <i className={styles.dot} style={{ left: `${x(at)}%`, top: `${y(daily[at].visitors)}%` }} />
              <div className={styles.tip} style={x(at) > 50 ? { right: `${100 - x(at)}%` } : { left: `${x(at)}%` }}>
                <small>{date(daily[at].day, 'short')}</small>
                <strong>
                  {number(daily[at].visitors)} {t({ es: 'visitantes', en: 'visitors' })}
                </strong>
                <span>
                  {number(daily[at].views)} {t({ es: 'páginas vistas', en: 'page views' })}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className={styles.axis} aria-hidden="true">
        {[0, 1 / 3, 2 / 3, 1].map((f) => (
          <small key={f}>{date(daily[Math.round(f * last)].day)}</small>
        ))}
      </div>
      <details className={styles.table}>
        <summary>{t({ es: 'Ver como tabla', en: 'View as table' })}</summary>
        <div>
          <table>
            <thead>
              <tr>
                <th scope="col">{t({ es: 'Día', en: 'Day' })}</th>
                <th scope="col">{t({ es: 'Visitantes', en: 'Visitors' })}</th>
                <th scope="col">{t({ es: 'Páginas vistas', en: 'Page views' })}</th>
              </tr>
            </thead>
            <tbody>
              {[...daily].reverse().map((d) => (
                <tr key={d.day}>
                  <th scope="row">{date(d.day, 'short')}</th>
                  <td>{number(d.visitors)}</td>
                  <td>{number(d.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
};

export default DailyChart;
