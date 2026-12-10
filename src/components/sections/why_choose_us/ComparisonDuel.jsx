// src/components/sections/why_choose_us/ComparisonDuel.jsx
// "CodeTree vs. Otras opciones" as an animated duel:
// - headline that comes into focus word by word
// - CodeTree on a glowing pedestal vs. a dull one, meeting at a pulsing VS orb
// - feature chips that drop and settle around the CodeTree pedestal
// - a dealt card deck with the active aspect, switched with swatch-like pills
// - a problem banner for each aspect, and a giant reflected wordmark
import React, { useEffect, useRef, useState } from 'react';
import { FaCheckCircle, FaTimesCircle, FaCubes, FaExclamationTriangle } from 'react-icons/fa';
import styles from './ComparisonDuel.module.css';
import { useLang } from '../../../i18n/LanguageContext';

const CYCLE_MS = 3600;
const HEADLINE = [
  { text: 'CodeTree', accent: true },
  { text: 'vs.' },
  { text: { es: 'Otras', en: 'Other' } },
  { text: { es: 'opciones', en: 'options' } },
];
// resting tilt and position of each dropped chip, around the pedestal
const CHIP_SLOTS = [
  { x: '4%', y: '14%', r: -9 },
  { x: '58%', y: '4%', r: 7 },
  { x: '10%', y: '44%', r: 5 },
  { x: '64%', y: '34%', r: -6 },
  { x: '2%', y: '72%', r: 4 },
  { x: '66%', y: '64%', r: -5 },
];

const ComparisonDuel = ({ comparisons }) => {
  const { t } = useLang();
  const rootRef = useRef(null);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoPlaying = inView && !reduceMotion;

  useEffect(() => {
    if (!autoPlaying) return undefined;
    // endless loop: always schedule the next aspect, wrapping back to the first
    const id = setTimeout(() => setActive((a) => (a + 1) % comparisons.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [autoPlaying, active, comparisons.length]);

  const pick = (i) => setActive(i);

  const item = comparisons[active];

  return (
    <div
      ref={rootRef}
      className={`${styles.duelWrap} ${seen ? styles.seen : ''}`}
      data-running={inView ? 'true' : 'false'}
    >
      <h3 className={styles.headline} aria-label={t({ es: 'CodeTree vs. Otras opciones', en: 'CodeTree vs. Other options' })}>
        {HEADLINE.map((w, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`${styles.word} ${w.accent ? styles.wordAccent : ''}`}
            style={{ '--w': i }}
          >
            {t(w.text)}
          </span>
        ))}
      </h3>
      <p className={styles.lead}>
        {t({
          es: 'Partimos de los problemas reales de tu negocio y te mostramos cómo los resolvemos.',
          en: 'We start from your business’s real problems and show you how we solve them.',
        })}
      </p>

      {/* ---------- Duel stage ---------- */}
      <div className={styles.stage}>
        <div className={styles.arena}>
          {/* CodeTree side */}
          <div className={`${styles.side} ${styles.sideCt}`}>
            <div className={styles.chips} key={`chips-${active}`} aria-hidden="true">
              {item.tags.map((tag, i) => {
                const slot = CHIP_SLOTS[i % CHIP_SLOTS.length];
                return (
                  <span
                    key={tag}
                    className={styles.chip}
                    style={{ left: slot.x, top: slot.y, '--r': `${slot.r}deg`, '--k': i }}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
            <div className={styles.pedestal}>
              <span className={styles.cone} />
              <div className={styles.emblem}>
                <img src="/assets/logo.svg" alt="" />
              </div>
              <span className={styles.ring} />
              <span className={styles.ringGlow} />
            </div>
            <span className={styles.sideName}>CodeTree</span>
          </div>

          {/* VS core */}
          <div className={styles.core} aria-hidden="true">
            <span className={`${styles.beam} ${styles.beamCt}`} />
            <span className={`${styles.beam} ${styles.beamOt}`} />
            <span className={styles.ripple} style={{ '--k': 0 }} />
            <span className={styles.ripple} style={{ '--k': 1 }} />
            <span className={styles.ripple} style={{ '--k': 2 }} />
            <span className={styles.orb}>VS</span>
          </div>

          {/* Others side */}
          <div className={`${styles.side} ${styles.sideOt}`}>
            <div className={styles.pedestal}>
              <div className={`${styles.emblem} ${styles.emblemDull}`}>
                <FaCubes />
              </div>
              <span className={`${styles.ring} ${styles.ringDull}`} />
            </div>
            <span className={styles.sideName}>{t({ es: 'Otras opciones', en: 'Other options' })}</span>
          </div>
        </div>

        {/* The client problem this aspect solves */}
        <div className={styles.problem} key={`pb-${active}`}>
          <span className={styles.problemIcon}><FaExclamationTriangle /></span>
          <div>
            <span className={styles.problemKicker}>{t({ es: 'El problema', en: 'The problem' })}</span>
            <p>{item.problem}</p>
          </div>
        </div>

        {/* Dealt cards for the active aspect */}
        <div className={styles.cards}>
          <div className={`${styles.deck} ${styles.deckCt}`}>
            <article className={`${styles.card} ${styles.cardCt}`} key={`ct-${active}`}>
              <span className={styles.cardKicker}>{t({ es: 'Cómo lo resolvemos', en: 'How we solve it' })}</span>
              <p>
                <FaCheckCircle className={styles.iconYes} />
                {item.codetree}
              </p>
            </article>
          </div>
          <div className={`${styles.deck} ${styles.deckOt}`}>
            <article className={`${styles.card} ${styles.cardOt}`} key={`ot-${active}`}>
              <span className={styles.cardKicker}>{t({ es: 'Lo que suele pasar', en: 'What usually happens' })}</span>
              <p>
                <FaTimesCircle className={styles.iconNo} />
                {item.others}
              </p>
            </article>
          </div>
        </div>

        {/* Swatch-like aspect picker */}
        <div className={styles.swatches} role="tablist" aria-label={t({ es: 'Aspectos', en: 'Aspects' })}>
          {comparisons.map((c, i) => (
            <button
              key={c.aspect}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`${styles.swatch} ${i === active ? styles.swatchOn : ''}`}
              onClick={() => pick(i)}
            >
              <span>{c.aspect}</span>
              {i === active && autoPlaying && (
                <i key={`p-${active}`} className={styles.swatchProgress} style={{ '--ms': `${CYCLE_MS}ms` }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ---------- Giant reflected wordmark ---------- */}
      <div className={styles.wordmark} aria-hidden="true">
        <span>CODETREE</span>
      </div>
    </div>
  );
};

export default ComparisonDuel;
