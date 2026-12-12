import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../../i18n/lang';
import { ApiError, getStats, type Stats } from './api';
import Dashboard from './Dashboard';
import { errorText } from './errors';
import SignIn from './SignIn';
import styles from './Admin.module.css';

const REFRESH_MS = 60_000;

const AdminApp = () => {
  const { t } = useLang();
  const [days, setDays] = useState(30);
  const [stats, setStats] = useState<Stats | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const [error, setError] = useState('');
  const [round, setRound] = useState(0); // bumped to load again

  const reload = useCallback(() => {
    setError('');
    setSignedOut(false);
    setRound((n) => n + 1);
  }, []);

  const leave = useCallback(() => {
    setStats(null);
    setSignedOut(true);
  }, []);

  useEffect(() => {
    if (signedOut) return undefined;
    let current = true;
    const load = async () => {
      try {
        const next = await getStats(days);
        if (!current) return;
        setStats(next);
        setError('');
      } catch (e) {
        if (!current) return;
        if (e instanceof ApiError && e.code === 'signed_out') leave();
        else setError(errorText(e, t));
      }
    };
    void load();
    const id = window.setInterval(() => {
      if (!document.hidden) void load();
    }, REFRESH_MS);
    return () => {
      current = false;
      window.clearInterval(id);
    };
  }, [days, round, signedOut, leave, t]);

  if (signedOut) return <SignIn onDone={reload} />;
  if (stats) return <Dashboard stats={stats} days={days} error={error} onDays={setDays} onSignedOut={leave} />;
  return (
    <main className={styles.center}>
      <p role="status">{error || t({ es: 'Cargando…', en: 'Loading…' })}</p>
      {error && (
        <button type="button" className={styles.primary} onClick={reload}>
          {t({ es: 'Reintentar', en: 'Try again' })}
        </button>
      )}
    </main>
  );
};

export default AdminApp;
