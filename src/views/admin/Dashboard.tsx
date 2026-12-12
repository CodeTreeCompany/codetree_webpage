import { useState } from 'react';
import { LanguageToggle, useLang, type Pair } from '../../i18n/lang';
import { signOut, type Count, type Stats } from './api';
import DailyChart from './DailyChart';
import { errorText } from './errors';
import PasswordDialog from './PasswordDialog';
import styles from './Admin.module.css';

const RANGES: { days: number; label: Pair }[] = [
  { days: 7, label: { es: '7 días', en: '7 days' } },
  { days: 30, label: { es: '30 días', en: '30 days' } },
  { days: 90, label: { es: '90 días', en: '90 days' } },
  { days: 365, label: { es: '1 año', en: '1 year' } },
];

// Readable names for the values the API returns; anything else is shown as it is
const NAMES: Record<string, Pair> = {
  '/': { es: 'Inicio', en: 'Home' },
  '/servicios': { es: 'Servicios', en: 'Services' },
  '/proyectos': { es: 'Proyectos', en: 'Projects' },
  '/support': { es: 'Soporte', en: 'Support' },
  '/carreras': { es: 'Carreras', en: 'Careers' },
  '/faq': { es: 'Preguntas frecuentes', en: 'FAQ' },
  phone: { es: 'Teléfono', en: 'Phone' },
  tablet: { es: 'Tableta', en: 'Tablet' },
  computer: { es: 'Computadora', en: 'Computer' },
  es: { es: 'Español', en: 'Spanish' },
  en: { es: 'Inglés', en: 'English' },
  whatsapp: { es: 'WhatsApp', en: 'WhatsApp' },
  call: { es: 'Llamada', en: 'Call' },
  email: { es: 'Correo', en: 'Email' },
  contact_open: { es: 'Abrió el formulario', en: 'Opened the form' },
  contact_sent: { es: 'Envió el formulario', en: 'Sent the form' },
};

interface BarsProps {
  title: string;
  unit: string;
  rows: Count[];
  name?: (value: string) => string;
}

const Bars = ({ title, unit, rows, name }: BarsProps) => {
  const { t, lang } = useLang();
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <section className={styles.card}>
      <h2>
        {title} <small>{unit}</small>
      </h2>
      {rows.length === 0 ? (
        <p className={styles.empty}>{t({ es: 'Sin datos todavía', en: 'No data yet' })}</p>
      ) : (
        <ul className={styles.bars}>
          {rows.map((r) => {
            const label = name?.(r.name) ?? (r.name in NAMES ? t(NAMES[r.name]) : r.name);
            return (
              <li key={r.name}>
                <span title={label}>{label}</span>
                <b>{r.count.toLocaleString(lang)}</b>
                <i style={{ width: `${(r.count / max) * 100}%` }} />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

const Tile = ({ label, value, previous }: { label: string; value: number; previous: number }) => {
  const { t, lang } = useLang();
  const change = previous ? Math.round(((value - previous) / previous) * 100) : null;
  return (
    <div className={styles.tile}>
      <span>{label}</span>
      <strong>{value.toLocaleString(lang)}</strong>
      <small>
        {change === null
          ? t({ es: 'Sin periodo anterior', en: 'No earlier period' })
          : `${change > 0 ? '▲' : change < 0 ? '▼' : '='} ${Math.abs(change)}% ${t({ es: 'vs. periodo anterior', en: 'vs. previous period' })}`}
      </small>
    </div>
  );
};

interface DashboardProps {
  stats: Stats;
  days: number;
  error: string;
  onDays: (days: number) => void;
  onSignedOut: () => void;
}

const Dashboard = ({ stats, days, error, onDays, onSignedOut }: DashboardProps) => {
  const { t, lang } = useLang();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [leaveError, setLeaveError] = useState('');
  const { totals } = stats;
  const visitors = t({ es: 'visitantes', en: 'visitors' });
  const times = t({ es: 'veces', en: 'times' });
  const regions = new Intl.DisplayNames([lang], { type: 'region' });

  const leave = async () => {
    try {
      await signOut();
      onSignedOut();
    } catch (e) {
      setLeaveError(errorText(e, t)); // still signed in: say so instead of pretending
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <a href="/" className={styles.brand}>
          <img src="/assets/logo.webp" alt="" width="36" height="36" />
          CodeTree
        </a>
        <LanguageToggle />
        <details className={styles.account}>
          <summary>{stats.email}</summary>
          <div>
            <button type="button" onClick={() => setPasswordOpen(true)}>
              {t({ es: 'Cambiar contraseña', en: 'Change password' })}
            </button>
            <button type="button" onClick={leave}>
              {t({ es: 'Cerrar sesión', en: 'Sign out' })}
            </button>
          </div>
        </details>
      </header>

      <main>
        <div className={styles.heading}>
          <h1>{t({ es: 'Visitas del sitio', en: 'Site visits' })}</h1>
          <span className={styles.online}>
            <i /> {stats.online} {t({ es: 'en los últimos 5 minutos', en: 'in the last 5 minutes' })}
          </span>
          <div className={styles.ranges} role="group" aria-label={t({ es: 'Periodo', en: 'Period' })}>
            {RANGES.map((r) => (
              <button key={r.days} type="button" aria-pressed={r.days === days} onClick={() => onDays(r.days)}>
                {t(r.label)}
              </button>
            ))}
          </div>
        </div>

        {(error || leaveError) && (
          <p className={styles.error} role="alert">
            {error || leaveError}
          </p>
        )}

        <div className={styles.tiles}>
          <Tile label={t({ es: 'Visitantes', en: 'Visitors' })} value={totals.visitors} previous={totals.previous_visitors} />
          <Tile label={t({ es: 'Páginas vistas', en: 'Page views' })} value={totals.views} previous={totals.previous_views} />
          <Tile label={t({ es: 'Contactos', en: 'Contacts' })} value={totals.contacts} previous={totals.previous_contacts} />
        </div>

        <div className={styles.cards}>
          <DailyChart daily={stats.daily} />
          <Bars title={t({ es: 'Páginas', en: 'Pages' })} unit={visitors} rows={stats.pages} />
          <Bars
            title={t({ es: 'De dónde llegan', en: 'Where they come from' })}
            unit={visitors}
            rows={stats.sources}
            name={(v) => v || t({ es: 'Directo o dentro del sitio', en: 'Direct or within the site' })}
          />
          <Bars title={t({ es: 'Acciones de contacto', en: 'Contact actions' })} unit={times} rows={stats.actions} />
          <Bars title={t({ es: 'Proyectos abiertos', en: 'Projects opened' })} unit={times} rows={stats.projects} />
          <Bars
            title={t({ es: 'Países', en: 'Countries' })}
            unit={visitors}
            rows={stats.countries}
            name={(v) => (v ? (regions.of(v) ?? v) : t({ es: 'Desconocido', en: 'Unknown' }))}
          />
          <Bars title={t({ es: 'Dispositivos', en: 'Devices' })} unit={visitors} rows={stats.devices} />
          <Bars title={t({ es: 'Idiomas', en: 'Languages' })} unit={visitors} rows={stats.languages} />
        </div>

        <p className={styles.note}>
          {t({
            es: 'Cada persona cuenta una vez por día. “Contactos” suma WhatsApp, llamadas, correos y formularios enviados. No se usan cookies de seguimiento ni se guardan direcciones IP. Tus visitas con la sesión abierta no se cuentan.',
            en: 'Each person counts once per day. “Contacts” adds up WhatsApp, calls, emails and forms sent. No tracking cookies are used and no IP addresses are stored. Your own visits while signed in are not counted.',
          })}
        </p>
      </main>

      {passwordOpen && <PasswordDialog onClose={() => setPasswordOpen(false)} />}
    </div>
  );
};

export default Dashboard;
