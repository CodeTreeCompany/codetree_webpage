// src/components/sections/hero/HeroShowcase.jsx
// Looping 3D "film" for the hero:
//   1. Circuit-tree pieces and the letters of "CodeTree" float scattered in 3D space
//   2. They fly together and assemble the CodeTree mark, data pulses run up the branches
//   3. The mark disperses and a 3D laptop + phone fly in showing real project screens
//   4. The devices leave and the loop restarts
// Pure CSS 3D transforms driven by a small phase machine. It pauses while off-screen
// or when the tab is hidden, and shows a still frame under prefers-reduced-motion.
import React, { useEffect, useRef, useState } from 'react';
import {
  FaReact,
  FaCloud,
  FaMobileAlt,
  FaDatabase,
  FaMicrochip,
  FaPython,
  FaBrain,
} from 'react-icons/fa';
import { showcaseScreens } from '../../../data/showcase_data';
import styles from './HeroShowcase.module.css';

// Tree geometry in a 600x600 box. Each piece is a separate 3D-movable layer.
const PIECES = [
  { id: 'trunk', d: 'M300 560 V130', leaf: { at: [300, 130], label: 'IA', Icon: FaBrain, color: '#8B5CF6' } },
  { id: 'web', d: 'M300 430 H220 L160 370 V300', leaf: { at: [160, 300], label: 'Web', Icon: FaReact, color: '#06B6D4' } },
  { id: 'cloud', d: 'M300 430 H380 L440 370 V300', leaf: { at: [440, 300], label: 'Cloud', Icon: FaCloud, color: '#3B82F6' } },
  { id: 'mobile', d: 'M300 250 H230 L180 200 V170', leaf: { at: [180, 170], label: 'Móvil', Icon: FaMobileAlt, color: '#10B981' } },
  { id: 'data', d: 'M300 250 H370 L420 200 V170', leaf: { at: [420, 170], label: 'Datos', Icon: FaDatabase, color: '#F59E0B' } },
  { id: 'iot', d: 'M300 490 H190 L120 420 V410', leaf: { at: [120, 410], label: 'IoT', Icon: FaMicrochip, color: '#14B8A6' } },
  { id: 'py', d: 'M300 490 H410 L480 420 V410', leaf: { at: [480, 410], label: 'Python', Icon: FaPython, color: '#2563EB' } },
  { id: 'roots', d: 'M300 560 L260 590 H200 M300 560 L340 590 H400' },
];

// Full root -> leaf routes for the light pulses once the tree is assembled
const PULSES = [
  { d: 'M300 560 V130', c: '#8B5CF6' },
  { d: 'M300 560 V430 H220 L160 370 V300', c: '#06B6D4' },
  { d: 'M300 560 V430 H380 L440 370 V300', c: '#3B82F6' },
  { d: 'M300 560 V250 H230 L180 200 V170', c: '#10B981' },
  { d: 'M300 560 V250 H370 L420 200 V170', c: '#F59E0B' },
  { d: 'M300 560 V490 H190 L120 420 V410', c: '#14B8A6' },
  { d: 'M300 560 V490 H410 L480 420 V410', c: '#2563EB' },
];

// Deterministic "random" scatter positions (percent of stage, px depth, degrees)
const SCATTER = [
  [-62, -38, 260, 48, -70, 22],
  [-78, 30, -180, -36, 52, -40],
  [70, -44, 140, 62, 30, 35],
  [-40, -70, -260, -58, -40, 18],
  [58, 52, 320, 40, 66, -28],
  [-70, 64, 200, -30, -58, 45],
  [80, 18, -240, 52, 44, -52],
  [10, 78, 120, 70, 20, 12],
  [-12, -82, -120, -64, 18, -20],
  [36, -76, 220, 28, -72, 30],
  [-86, -6, 60, -42, 80, -16],
  [88, -10, -60, 36, -76, 24],
  [-30, 86, -300, 56, 32, -36],
  [46, 84, 260, -48, -24, 40],
  [-56, -60, 160, 34, 60, -12],
  [64, 66, -200, -26, -48, 28],
];

const scatterStyle = (i) => {
  const [x, y, z, rx, ry, rz] = SCATTER[i % SCATTER.length];
  return {
    '--sx': `${x}%`,
    '--sy': `${y}%`,
    '--sz': `${z}px`,
    '--srx': `${rx}deg`,
    '--sry': `${ry}deg`,
    '--srz': `${rz}deg`,
    '--i': i,
  };
};

const WORD = ['C', 'o', 'd', 'e', 'T', 'r', 'e', 'e'];

// Phase timeline (ms). Each entry runs for `ms`, then moves to the next.
const TIMELINE = [
  { phase: 'scatter', ms: 80 },
  { phase: 'float', ms: 1100 },
  { phase: 'assemble', ms: 2600 },
  { phase: 'formed', ms: 2600 },
  { phase: 'disperse', ms: 900 },
  { phase: 'devices', ms: 10400 },
  { phase: 'devicesOut', ms: 900 },
];
const SCREEN_MS = 2600;

const HeroShowcase = () => {
  const stageRef = useRef(null);
  const [step, setStep] = useState(0);
  const [screen, setScreen] = useState(0);
  const [running, setRunning] = useState(false);
  const [reduced, setReduced] = useState(false);

  const phase = reduced ? 'devices' : TIMELINE[step].phase;
  const phoneScreens = showcaseScreens.filter((s) => s.mobile);

  // Respect reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // Only run while on screen and the tab is visible
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    let inView = false;
    const sync = () => setRunning(inView && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.15 });
    io.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  // Phase machine
  useEffect(() => {
    if (!running || reduced) return undefined;
    const t = window.setTimeout(
      () => setStep((s) => (s + 1) % TIMELINE.length),
      TIMELINE[step].ms
    );
    return () => window.clearTimeout(t);
  }, [step, running, reduced]);

  // Screen carousel while the devices are on stage
  useEffect(() => {
    if (phase !== 'devices' || reduced || !running) return undefined;
    const t = window.setInterval(
      () => setScreen((s) => (s + 1) % showcaseScreens.length),
      SCREEN_MS
    );
    return () => window.clearInterval(t);
  }, [phase, reduced, running]);

  // Start each devices act on the first screen
  useEffect(() => {
    if (phase === 'disperse') setScreen(0);
  }, [phase]);

  // Pointer parallax
  const onMove = (e) => {
    const el = stageRef.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) - 0.5).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty('--px', '0');
    stageRef.current?.style.setProperty('--py', '0');
  };

  const active = showcaseScreens[screen];
  const phoneIndex = phoneScreens.length ? screen % phoneScreens.length : 0;

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-phase={phase}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label="Animación: las piezas forman el árbol de CodeTree y luego se muestran nuestros proyectos en una laptop y un teléfono"
      role="img"
    >
      <div className={styles.camera}>
        {/* ---------- Act 1: the CodeTree mark ---------- */}
        <div className={styles.treeAct}>
          <div className={styles.treeBox}>
            {PIECES.map((p, i) => (
              <div key={p.id} className={styles.piece} style={scatterStyle(i)}>
                <svg viewBox="0 0 600 600" className={styles.pieceSvg} fill="none">
                  <path d={p.d} className={styles.branch} />
                </svg>
                {p.leaf && (
                  <div
                    className={styles.leaf}
                    style={{
                      left: `${(p.leaf.at[0] / 600) * 100}%`,
                      top: `${(p.leaf.at[1] / 600) * 100}%`,
                      '--c': p.leaf.color,
                    }}
                  >
                    <span className={styles.leafIcon}><p.leaf.Icon /></span>
                    <span className={styles.leafLabel}>{p.leaf.label}</span>
                  </div>
                )}
              </div>
            ))}

            {/* Pulses + junctions appear once the tree is formed */}
            <svg viewBox="0 0 600 600" className={styles.pulseSvg} fill="none">
              {PULSES.map((p, i) => (
                <path key={p.d} d={p.d} pathLength="1" className={styles.pulse} style={{ '--c': p.c, '--i': i }} />
              ))}
              {[[300, 490], [300, 430], [300, 250]].map(([x, y]) => (
                <circle key={y} cx={x} cy={y} r="6" className={styles.junction} />
              ))}
              <circle cx="300" cy="560" r="9" className={styles.seed} />
            </svg>
          </div>

          <div className={styles.word}>
            {WORD.map((ch, i) => (
              <span
                key={`${ch}-${i}`}
                className={`${styles.letter} ${i >= 4 ? styles.letterAccent : ''}`}
                style={scatterStyle(i + 8)}
              >
                {ch}
              </span>
            ))}
          </div>
          <p className={styles.tagline}>Software · Web · Móvil · IA · IoT</p>
        </div>

        {/* ---------- Act 2: devices with real project screens ---------- */}
        <div className={styles.deviceAct}>
          <div className={styles.laptop}>
            <div className={styles.lid}>
              <div className={styles.camDot} />
              <div className={styles.screen}>
                <div className={styles.browserBar}>
                  <span /><span /><span />
                  <em key={active.id}>{active.url}</em>
                </div>
                <div className={styles.screenStack}>
                  {showcaseScreens.map((s, i) => (
                    <img
                      key={s.id}
                      src={s.desktop}
                      alt=""
                      className={`${styles.shot} ${i === screen ? styles.shotActive : ''} ${
                        i === (screen - 1 + showcaseScreens.length) % showcaseScreens.length ? styles.shotPrev : ''
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                  <div className={styles.glare} />
                </div>
              </div>
            </div>
            <div className={styles.base}>
              <div className={styles.notch} />
            </div>
            <div className={styles.shadow} />
          </div>

          {phoneScreens.length > 0 && (
            <div className={styles.phone}>
              <div className={styles.phoneBody}>
                <div className={styles.island} />
                <div className={styles.phoneScreen}>
                  {phoneScreens.map((s, i) => (
                    <img
                      key={s.id}
                      src={s.mobile}
                      alt=""
                      className={`${styles.phoneShot} ${i === phoneIndex ? styles.shotActive : ''}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                  <div className={styles.glare} />
                </div>
              </div>
            </div>
          )}

          <div className={styles.caption} key={active.id}>
            <strong>{active.name}</strong>
            <span>{active.tag}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroShowcase;
