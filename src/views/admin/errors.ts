import type { Translate } from '../../i18n/lang';
import { ApiError } from './api';

const ERRORS = {
  wrong_credentials: { es: 'Correo o contraseña incorrectos.', en: 'Wrong email or password.' },
  wrong_password: { es: 'La contraseña actual no es correcta.', en: 'The current password is not correct.' },
  password_too_short: { es: 'Usa al menos 10 caracteres.', en: 'Use at least 10 characters.' },
  too_many_attempts: { es: 'Demasiados intentos. Espera 15 minutos.', en: 'Too many attempts. Wait 15 minutes.' },
  signed_out: { es: 'Tu sesión terminó. Vuelve a entrar.', en: 'Your session ended. Sign in again.' },
  offline: {
    es: 'El servidor de métricas no responde. Intenta de nuevo en un momento.',
    en: 'The metrics server is not responding. Try again in a moment.',
  },
};

export const errorText = (error: unknown, t: Translate) => {
  const code = error instanceof ApiError ? error.code : 'offline';
  return t(ERRORS[code as keyof typeof ERRORS] ?? ERRORS.offline);
};
