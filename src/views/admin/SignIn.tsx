import { useState, type SubmitEvent } from 'react';
import { LanguageToggle, useLang } from '../../i18n/lang';
import { signIn } from './api';
import { errorText } from './errors';
import styles from './Admin.module.css';

const SignIn = ({ onDone }: { onDone: () => void }) => {
  const { t } = useLang();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      await signIn(String(form.get('email')), String(form.get('password')));
      onDone();
    } catch (err) {
      setError(errorText(err, t));
      setBusy(false);
    }
  };

  return (
    <main className={styles.center}>
      <form className={styles.signIn} onSubmit={submit}>
        <img src="/assets/logo.webp" alt="" width="56" height="56" />
        <h1>{t({ es: 'Métricas de CodeTree', en: 'CodeTree metrics' })}</h1>
        <label>
          {t({ es: 'Correo', en: 'Email' })}
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          {t({ es: 'Contraseña', en: 'Password' })}
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button type="submit" className={styles.primary} disabled={busy}>
          {busy ? t({ es: 'Entrando…', en: 'Signing in…' }) : t({ es: 'Entrar', en: 'Sign in' })}
        </button>
        <LanguageToggle />
      </form>
    </main>
  );
};

export default SignIn;
