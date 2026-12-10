// src/i18n/LanguageContext.jsx
// Site-wide language (Spanish / English). Text is written inline as { es, en }
// pairs and picked with t(); plain strings pass through unchanged.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'codetree-lang';
const LanguageContext = createContext(null);

const initialLang = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) {
    /* storage unavailable */
  }
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'es';
  return nav.toLowerCase().startsWith('en') ? 'en' : 'es';
};

const isPair = (v) => v && typeof v === 'object' && !Array.isArray(v) && ('es' in v || 'en' in v);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'en' ? 'CodeTree - Technology Solutions' : 'CodeTree - Soluciones Tecnológicas';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable */
    }
  }, [lang]);

  const t = useCallback((v) => (isPair(v) ? v[lang] ?? v.es : v), [lang]);
  const toggle = useCallback(() => setLang((l) => (l === 'es' ? 'en' : 'es')), []);

  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
};

// Language switch used in the header (desktop and mobile menu)
export const LanguageToggle = ({ className = '' }) => {
  const { lang, setLang, t } = useLang();
  return (
    <div
      className={`lang-toggle ${className}`}
      role="group"
      aria-label={t({ es: 'Idioma del sitio', en: 'Site language' })}
    >
      {['es', 'en'].map((code) => (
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
