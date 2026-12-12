// src/i18n/lang.tsx
// Site-wide language (Spanish / English). Text is written inline as { es, en }
// pairs and picked with t(); plain strings pass through unchanged.
//
// Every Astro island is its own React tree, so the language lives in a small store
// outside React that all of them read. Pages are built in Spanish; a visitor who uses
// English gets it as each island starts (see the inline script in BaseLayout.astro).
import { useCallback, useSyncExternalStore } from 'react';

export type Lang = 'es' | 'en';
export type Pair<T = string> = { es: T; en: T };
export type Text = string | Pair;
export type Translate = <T>(value: T | Pair<T>) => T;

const STORAGE_KEY = 'codetree-lang';
const TITLES: Pair = {
  es: 'CodeTree - Soluciones Tecnológicas',
  en: 'CodeTree - Technology Solutions',
};

const listeners = new Set<() => void>();
let current: Lang | null = null;

const detect = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es';
};

const getLang = (): Lang => (current ??= detect());
const getServerLang = (): Lang => 'es';

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const setLang = (lang: Lang) => {
  current = lang;
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((listener) => listener());
};

const isPair = (v: unknown): v is Pair<unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && 'es' in v;

export const useLang = () => {
  const lang = useSyncExternalStore(subscribe, getLang, getServerLang);
  const t = useCallback(
    <T,>(value: T | Pair<T>): T => (isPair(value) ? ((value[lang] ?? value.es) as T) : (value as T)),
    [lang]
  );
  return { lang, setLang, t };
};

// Language switch used in the header
export const LanguageToggle = ({ className = '' }: { className?: string }) => {
  const { lang, t } = useLang();
  return (
    <div
      className={`lang-toggle ${className}`}
      role="group"
      aria-label={t({ es: 'Idioma del sitio', en: 'Site language' })}
    >
      {(['es', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? 'is-active' : ''}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          lang={code}
          title={code === 'es' ? 'Español' : 'English'}
        >
          {code.toUpperCase()}
        </button>
      ))}
      <span className="lang-toggle__thumb" data-pos={lang} aria-hidden="true" />
    </div>
  );
};
