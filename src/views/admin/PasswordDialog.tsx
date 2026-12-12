import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useLang } from '../../i18n/lang';
import { changePassword } from './api';
import { errorText } from './errors';
import styles from './Admin.module.css';

const PasswordDialog = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next = String(form.get('next'));
    if (next !== form.get('repeat')) {
      setError(t({ es: 'Las contraseñas nuevas no coinciden.', en: 'The new passwords do not match.' }));
      return;
    }
    setError('');
    try {
      await changePassword(String(form.get('current')), next);
      setDone(true);
    } catch (err) {
      setError(errorText(err, t));
    }
  };

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} className={styles.dialog} onClose={onClose}>
      {done ? (
        <div className={styles.form}>
          <h2>{t({ es: 'Contraseña cambiada', en: 'Password changed' })}</h2>
          <p>{t({ es: 'Se cerró la sesión en tus otros dispositivos.', en: 'Your other devices were signed out.' })}</p>
          <button type="button" className={styles.primary} onClick={close}>
            {t({ es: 'Listo', en: 'Done' })}
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={submit}>
          <h2>{t({ es: 'Cambiar contraseña', en: 'Change password' })}</h2>
          <label>
            {t({ es: 'Contraseña actual', en: 'Current password' })}
            <input name="current" type="password" autoComplete="current-password" required />
          </label>
          <label>
            {t({ es: 'Contraseña nueva (mínimo 10 caracteres)', en: 'New password (at least 10 characters)' })}
            <input name="next" type="password" autoComplete="new-password" minLength={10} required />
          </label>
          <label>
            {t({ es: 'Repite la contraseña nueva', en: 'Repeat the new password' })}
            <input name="repeat" type="password" autoComplete="new-password" minLength={10} required />
          </label>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <div className={styles.row}>
            <button type="button" className={styles.plain} onClick={close}>
              {t({ es: 'Cancelar', en: 'Cancel' })}
            </button>
            <button type="submit" className={styles.primary}>
              {t({ es: 'Guardar', en: 'Save' })}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
};

export default PasswordDialog;
