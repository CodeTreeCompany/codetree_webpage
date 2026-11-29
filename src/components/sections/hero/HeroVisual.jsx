// src/components/sections/hero/HeroVisual.jsx
// Animated "code tree" for the hero: circuit branches draw themselves from the root,
// data pulses travel to each technology leaf, and glass cards (code editor + deploy
// status) float in front with pointer parallax. Pure SVG/CSS, no video.
import React, { useRef, useCallback } from 'react';
import {
  FaReact,
  FaCloud,
  FaMobileAlt,
  FaDatabase,
  FaMicrochip,
  FaPython,
  FaBrain,
  FaCheck,
} from 'react-icons/fa';
import styles from './HeroVisual.module.css';

// Branch paths all start at the root (300,560) so pulses flow root -> leaf.
const BRANCHES = [
  { id: 'ai', d: 'M300 560 V130', end: [300, 130], label: 'IA', Icon: FaBrain, color: '#8B5CF6' },
  { id: 'web', d: 'M300 560 V430 H220 L160 370 V300', end: [160, 300], label: 'Web', Icon: FaReact, color: '#06B6D4' },
  { id: 'cloud', d: 'M300 560 V430 H380 L440 370 V300', end: [440, 300], label: 'Cloud', Icon: FaCloud, color: '#3B82F6' },
  { id: 'mobile', d: 'M300 560 V250 H230 L180 200 V170', end: [180, 170], label: 'Móvil', Icon: FaMobileAlt, color: '#10B981' },
  { id: 'data', d: 'M300 560 V250 H370 L420 200 V170', end: [420, 170], label: 'Datos', Icon: FaDatabase, color: '#F59E0B' },
  { id: 'iot', d: 'M300 560 V490 H190 L120 420 V410', end: [120, 410], label: 'IoT', Icon: FaMicrochip, color: '#14B8A6' },
  { id: 'py', d: 'M300 560 V490 H410 L480 420 V410', end: [480, 410], label: 'Python', Icon: FaPython, color: '#2563EB' },
];

const JUNCTIONS = [
  [300, 490],
  [300, 430],
  [300, 250],
];

const ROOTS = [
  'M300 560 L260 590 H200',
  'M300 560 L340 590 H400',
  'M300 560 V600',
];

const CODE = [
  { text: 'const tree = new CodeTree();', chars: 28 },
  { text: "tree.grow({ idea: 'tuya' });", chars: 28 },
  { text: 'await tree.deploy();', chars: 20 },
];

const HeroVisual = () => {
  const stageRef = useRef(null);

  const handleMove = useCallback((e) => {
    const el = stageRef.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.setProperty('--px', px.toFixed(3));
    el.style.setProperty('--py', py.toFixed(3));
  }, []);

  const handleLeave = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-hidden="true"
    >
      {/* Ambient backdrop */}
      <div className={`${styles.layer} ${styles.backdrop}`} style={{ '--depth': 6 }}>
        <div className={styles.ring} />
        <div className={styles.grid} />
      </div>

      {/* Circuit tree */}
      <div className={styles.layer} style={{ '--depth': 12 }}>
        <svg className={styles.tree} viewBox="0 0 600 600" fill="none">
          <defs>
            <linearGradient id="ctTrunk" x1="300" y1="600" x2="300" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {ROOTS.map((d, i) => (
            <path key={d} d={d} pathLength="1" className={styles.root} style={{ '--i': i }} />
          ))}

          {BRANCHES.map((b, i) => (
            <g key={b.id}>
              <path d={b.d} pathLength="1" className={styles.branch} style={{ '--i': i }} />
              <path
                d={b.d}
                pathLength="1"
                className={styles.pulse}
                style={{ '--i': i, '--c': b.color }}
              />
            </g>
          ))}

          {JUNCTIONS.map(([x, y], i) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className={styles.junction} style={{ '--i': i }} />
          ))}
          <circle cx="300" cy="560" r="8" className={styles.seed} />
        </svg>

        {/* Technology leaves */}
        {BRANCHES.map((b, i) => (
          <div
            key={b.id}
            className={styles.leaf}
            style={{
              left: `${(b.end[0] / 600) * 100}%`,
              top: `${(b.end[1] / 600) * 100}%`,
              '--c': b.color,
              '--i': i,
            }}
          >
            <span className={styles.leafIcon}>
              <b.Icon />
            </span>
            <span className={styles.leafLabel}>{b.label}</span>
          </div>
        ))}
      </div>

      {/* Floating code editor */}
      <div className={`${styles.layer} ${styles.codeLayer}`} style={{ '--depth': 22 }}>
        <div className={`${styles.glass} ${styles.code}`}>
          <div className={styles.codeBar}>
            <span />
            <span />
            <span />
            <em>codetree.js</em>
          </div>
          <div className={styles.codeBody}>
            {CODE.map((line, i) => (
              <div key={line.text} className={styles.codeLine}>
                <span className={styles.lineNo}>{i + 1}</span>
                <span
                  className={styles.typed}
                  style={{ '--chars': line.chars, '--i': i }}
                >
                  {line.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deploy status card */}
      <div className={`${styles.layer} ${styles.statusLayer}`} style={{ '--depth': 28 }}>
        <div className={`${styles.glass} ${styles.status}`}>
          <span className={styles.statusIcon}>
            <FaCheck />
          </span>
          <div className={styles.statusText}>
            <strong>Deploy exitoso</strong>
            <span>Producción · 100%</span>
            <div className={styles.progress}>
              <i />
            </div>
          </div>
        </div>
      </div>

      {/* Uptime chip */}
      <div className={`${styles.layer} ${styles.chipLayer}`} style={{ '--depth': 18 }}>
        <div className={`${styles.glass} ${styles.chip}`}>
          <span className={styles.liveDot} />
          99.9% uptime
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;
