// Quick first-visit tour of the home page: a spotlight moves over the real page while a
// small card explains each stop. Next / Skip, arrow keys, Escape or a click outside.
import { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaTimes } from 'react-icons/fa';
import { useLang, type Pair } from '../../i18n/lang';
import styles from './Tour.module.css';

interface Step {
  /** What to light up: the first visible match. Without it the card is centred. */
  target?: string;
  /** Sections are scrolled to; the menu is always on screen */
  section?: boolean;
  title: Pair;
  text: Pair;
}

const STEPS: Step[] = [
  {
    title: { es: '¡Bienvenido a CodeTree!', en: 'Welcome to CodeTree!' },
    text: { es: 'Te mostramos el sitio en 20 segundos.', en: 'Let us show you around in 20 seconds.' },
  },
  {
    target: '#services',
    section: true,
    title: { es: 'Lo que hacemos', en: 'What we do' },
    text: { es: 'Cada servicio empieza por el problema que resuelve en tu negocio.', en: 'Each service starts with the problem it solves for your business.' },
  },
  {
    target: '#why-us',
    section: true,
    title: { es: 'Por qué elegirnos', en: 'Why choose us' },
    text: { es: 'Compara cómo trabajamos frente a otras opciones.', en: 'See how we work compared with other options.' },
  },
  {
    target: 'nav a[href="/proyectos"]',
    title: { es: 'Nuestros proyectos', en: 'Our projects' },
    text: { es: 'Aquí ves software real que ya está funcionando.', en: 'Real software that is already at work.' },
  },
  {
    target: '[data-tour="contact"]',
    title: { es: 'Hablemos', en: 'Let’s talk' },
    text: { es: 'Escríbenos por WhatsApp, teléfono o correo desde cualquier página.', en: 'Reach us by WhatsApp, phone or email from any page.' },
  },
  {
    target: '.lang-toggle',
    title: { es: 'En tu idioma', en: 'In your language' },
    text: { es: 'Cambia entre español e inglés cuando quieras.', en: 'Switch between Spanish and English any time.' },
  },
];

const GAP = 12;

const findVisible = (selector: string) =>
  [...document.querySelectorAll<HTMLElement>(selector)].find((el) => el.getBoundingClientRect().width > 0);

const Tour = ({ onClose }: { onClose: () => void }) => {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const spotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const box = useRef<number[] | null>(null); // where the spotlight is now
  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  const finish = () => {
    onClose();
    window.scrollTo({ top: 0 });
  };
  const go = (to: number) => {
    if (to >= STEPS.length) finish();
    else setIndex(Math.max(0, to));
  };

  // Scroll to the section, then follow the target with the spotlight and the card
  useEffect(() => {
    const spot = spotRef.current;
    const card = cardRef.current;
    if (!spot || !card) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = step.target ? findVisible(step.target) : undefined;
    const header = document.querySelector('header')?.offsetHeight ?? 0;
    const settle = () => {
      if (!target || !step.section) return;
      const top = target.getBoundingClientRect().top - header;
      if (Math.abs(top) > 4) window.scrollTo({ top: window.scrollY + top, behavior: reduced ? 'instant' : 'smooth' });
    };
    settle();
    // Sections start up while we pass them and can change height: aim once more
    const again = window.setTimeout(settle, 900);

    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const cw = card.offsetWidth;
      const ch = card.offsetHeight;
      const tabBar = window.matchMedia('(max-width: 1024px)').matches ? 72 : 0;

      let goal = [vw / 2, vh / 2, 0, 0]; // x, y, width, height
      let x = (vw - cw) / 2;
      let y = (vh - ch) / 2;
      if (target) {
        const r = target.getBoundingClientRect();
        if (step.section) {
          y = vh - tabBar - ch - GAP;
          const top = Math.max(r.top, header) + GAP;
          const bottom = Math.min(r.bottom, y) - GAP;
          goal = [GAP, top, vw - GAP * 2, Math.max(0, bottom - top)];
        } else {
          goal = [r.left - 6, r.top - 6, r.width + 12, r.height + 12];
          x = Math.min(vw - cw - GAP, Math.max(GAP, r.left + r.width / 2 - cw / 2));
          y = r.top > vh / 2 ? r.top - ch - GAP * 2 : r.bottom + GAP * 2;
        }
      }
      const from = box.current;
      const now = from && !reduced ? from.map((v, i) => (Math.abs(goal[i] - v) < 0.5 ? goal[i] : v + (goal[i] - v) * 0.22)) : goal;
      box.current = now;
      spot.style.transform = `translate(${now[0]}px, ${now[1]}px)`;
      spot.style.width = `${now[2]}px`;
      spot.style.height = `${now[3]}px`;
      card.style.transform = `translate(${Math.round(x)}px, ${Math.round(Math.max(GAP, y))}px)`;
    };
    frame();
    nextRef.current?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(again);
    };
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(index + 1);
      else if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className={styles.tour} onClick={onClose}>
      <div ref={spotRef} className={styles.spot} aria-hidden="true" />
      <div
        ref={cardRef}
        className={styles.card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-text"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.close} onClick={onClose} aria-label={t({ es: 'Cerrar recorrido', en: 'Close tour' })}>
          <FaTimes />
        </button>
        <div key={index} className={styles.copy} aria-live="polite">
          <h2 id="tour-title">{t(step.title)}</h2>
          <p id="tour-text">{t(step.text)}</p>
        </div>
        <div className={styles.foot}>
          <span className={styles.dots} role="img" aria-label={`${index + 1} / ${STEPS.length}`}>
            {STEPS.map((_, i) => (
              <i key={i} className={i === index ? styles.on : ''} />
            ))}
          </span>
          {!last && (
            <button type="button" className={styles.skip} onClick={onClose}>
              {t({ es: 'Saltar', en: 'Skip' })}
            </button>
          )}
          <button ref={nextRef} type="button" className={styles.next} onClick={() => go(index + 1)}>
            {last ? t({ es: 'Listo', en: 'Done' }) : t({ es: 'Siguiente', en: 'Next' })}
            {!last && <FaArrowRight />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tour;
