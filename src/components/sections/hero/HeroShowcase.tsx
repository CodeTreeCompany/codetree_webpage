// Looping 3D "film" for the hero:
//   1. A bonsai-style tree grows on a stone block, its branches swaying in the wind
//   2. Leaves and blossoms bloom, then the problems we solve ripen as glowing fruits and
//      the letters of "CodeTree" fly in
//   3. The fruits fly off and a 3D laptop + phone show real project screens
//   4. The devices leave and the loop restarts
// Phones and tablets show it below the text, where a quick scroll would miss the growing.
// There the page arrives with the tree already grown, and later rounds grow faster.
// CSS animations driven by a small phase machine. It pauses while off-screen or when
// the tab is hidden, and shows a still frame under prefers-reduced-motion.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactElement } from 'react';
import { showcaseScreens } from '../../../data/showcase_data';
import { buildTree, shade, FRUITS, type Fruit as FruitData, type TreeNode } from './treeModel';
import { usePrefersReducedMotion } from '../../../utils/useInView';
import { useLang } from '../../../i18n/lang';
import styles from './HeroShowcase.module.css';

const { trunk: TREE, fruitNodes: FRUIT_NODES } = buildTree();

// Only the main boughs sway; the twigs ride on them. Swaying every twig on its own
// meant hundreds of simultaneous SVG animations for a difference nobody can see.
const SWAY_DEPTH = 2;
const boughClass = (n: TreeNode) => (n.depth <= SWAY_DEPTH ? styles.bough : undefined);

// One branch segment; children are nested so they sway on top of their parent
const boughStyle = (n: TreeNode): CSSProperties | undefined => n.depth > SWAY_DEPTH ? undefined : ({
  transformOrigin: `${n.x.toFixed(1)}px ${n.y.toFixed(1)}px`,
  '--d': n.depth,
  '--a': `${(0.4 + n.depth * 0.55).toFixed(2)}deg`,
  '--t': `${(3.4 + (n.id % 5) * 0.45).toFixed(2)}s`,
});

const Bough = ({ n }: { n: TreeNode }) => (
  <g className={boughClass(n)} style={boughStyle(n)}>
    <path d={n.d} pathLength="1" className={styles.bark} strokeWidth={n.w} />
    {n.depth <= 2 && <path d={n.d} pathLength="1" className={styles.barkLight} strokeWidth={n.w * 0.32} />}
    {n.children.map((c) => (
      <Bough key={c.id} n={c} />
    ))}
    {n.leaves.map((l, i) => (
      <g key={`l${i}`} transform={`rotate(${l.rot} ${l.x} ${l.y})`}>
        <ellipse
          className={styles.foliage}
          cx={l.x}
          cy={l.y}
          rx={l.rx}
          ry={l.ry}
          fill={l.fill}
          style={{ '--ld': `${l.delay}s` }}
        />
      </g>
    ))}
    {n.blossoms.map((b, i) => (
      <circle
        key={`b${i}`}
        className={`${styles.foliage} ${styles.blossom}`}
        cx={b.x}
        cy={b.y}
        r={b.r}
        fill={b.fill}
        style={{ '--ld': `${b.delay}s` }}
      />
    ))}
  </g>
);

// Fruits sit in a top layer (never hidden by leaves) wrapped in copies of their
// ancestors' sway groups, so they move exactly with their branch
const FruitLayer = () =>
  FRUIT_NODES.map(({ node, fruit, chain }) =>
    chain.reduceRight<ReactElement>(
      (child, anc) => (
        <g key={`${node.id}-${anc.id}`} className={boughClass(anc)} style={boughStyle(anc)}>
          {child}
        </g>
      ),
      <Fruit n={node} fruit={fruit} />
    )
  );

const Fruit = ({ n, fruit }: { n: TreeNode; fruit: FruitData }) => {
  const { t } = useLang();
  const { Icon } = fruit;
  const ex = Math.round(n.ex);
  const ey = Math.round(n.ey);
  const cx = ex;
  const cy = ey + 40;
  return (
    <g
      className={styles.fruit}
      style={{ transformOrigin: `${ex}px ${ey}px`, '--k': fruit.index, '--c': fruit.color }}
    >
      <path d={`M${ex} ${ey}q4 7 0 14`} className={styles.stem} />
      <circle cx={cx} cy={cy + 3} r="26" className={styles.fruitGlow} />
      <circle cx={cx} cy={cy} r="25" fill={`url(#fruit-${fruit.index})`} />
      <ellipse cx={cx - 8} cy={cy - 10} rx="8" ry="5" className={styles.fruitShine} transform={`rotate(-30 ${cx - 8} ${cy - 10})`} />
      <Icon x={cx - 12} y={cy - 12} width="24" height="24" className={styles.fruitIcon} />
      <text x={cx} y={cy + 48} className={styles.fruitLabel}>{t(fruit.label)}</text>
    </g>
  );
};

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

const scatterStyle = (i: number) => {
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
  { phase: 'seed', ms: 80 },
  { phase: 'grow', ms: 2700 },
  { phase: 'bloom', ms: 1500 },
  { phase: 'fruit', ms: 1700 },
  { phase: 'formed', ms: 2800 },
  { phase: 'disperse', ms: 1000 },
  { phase: 'devices', ms: showcaseScreens.length * 3000 },
  { phase: 'devicesOut', ms: 900 },
];
const GROWN = ['grow', 'bloom', 'fruit', 'formed'];
const BLOOMED = ['bloom', 'fruit', 'formed'];
const FRUITED = ['fruit', 'formed'];
const SCREEN_MS = 3000;
const FORMED = TIMELINE.findIndex((s) => s.phase === 'formed');

// The showcase sits below the text. Same width and --pace as in HeroShowcase.module.css
const isStacked = () => window.matchMedia('(max-width: 1024px)').matches;
const STACKED_PACE = 0.5;

const HeroShowcase = () => {
  const { t } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(FORMED);
  const [booted, setBooted] = useState(false);
  const [screen, setScreen] = useState(0);
  const [running, setRunning] = useState(false);

  const reduced = usePrefersReducedMotion();
  // The project screens are only downloaded once the tree has grown
  const [loadShots, setLoadShots] = useState(false);

  const phase = reduced ? 'devices' : TIMELINE[step].phase;
  const phoneScreens = showcaseScreens.filter((s) => s.mobile);

  // Beside the text (computers) the film starts from the seed
  useEffect(() => {
    if (!isStacked()) setStep(0);
    setBooted(true);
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
      // Below the text, wait for half of it: the tree must not leave before it is seen
    }, { threshold: isStacked() ? 0.5 : 0.15 });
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
    const growing = step > 0 && step < FORMED;
    const t = window.setTimeout(
      () => setStep((s) => (s + 1) % TIMELINE.length),
      TIMELINE[step].ms * (growing && isStacked() ? STACKED_PACE : 1)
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

  useEffect(() => {
    if (reduced || (running && step >= 2)) setLoadShots(true);
  }, [reduced, running, step]);

  // Start each devices act on the first screen
  useEffect(() => {
    if (phase === 'disperse') setScreen(0);
  }, [phase]);

  // Pointer parallax
  const onMove = (e: PointerEvent) => {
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
  const phoneIndex = phoneScreens.findIndex((s) => s.id === active.id);

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-phase={phase}
      data-waiting={booted ? undefined : ''}
      data-grown={GROWN.includes(phase)}
      data-bloomed={BLOOMED.includes(phase)}
      data-fruited={FRUITED.includes(phase)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label={t({
        es: 'Animación: crece el árbol de CodeTree y sus frutos son los problemas que resolvemos; luego se muestran nuestros proyectos en una laptop y un teléfono',
        en: 'Animation: the CodeTree tree grows and its fruits are the problems we solve; then our projects appear on a laptop and a phone',
      })}
      role="img"
    >
      <div className={styles.camera}>
        {/* ---------- Act 1: the CodeTree tree ---------- */}
        <div className={styles.treeAct}>
          <div className={styles.treeBox}>
            <svg viewBox="0 -30 600 630" className={styles.treeSvg}>
              <defs>
                {FRUITS.map((fr, i) => (
                  <radialGradient key={fr.color} id={`fruit-${i}`} cx="0.35" cy="0.3" r="0.75">
                    <stop offset="0" stopColor={shade(fr.color, 0.55)} />
                    <stop offset="0.45" stopColor={fr.color} />
                    <stop offset="1" stopColor={shade(fr.color, -0.45)} />
                  </radialGradient>
                ))}
                <linearGradient id="rockTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" className={styles.rockHi} />
                  <stop offset="1" className={styles.rockMid} />
                </linearGradient>
                <linearGradient id="rockFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" className={styles.rockMid} />
                  <stop offset="1" className={styles.rockLow} />
                </linearGradient>
              </defs>

              {/* Stone block (does not sway) */}
              <g className={styles.rock}>
                <ellipse cx="300" cy="594" rx="150" ry="10" className={styles.rockShadow} />
                <path d="M196 528 L404 520 L400 588 Q300 600 200 590 Z" fill="url(#rockFront)" />
                <path d="M404 520 L430 512 L426 576 L400 588 Z" className={styles.rockSide} />
                <path d="M196 528 L226 512 L430 512 L404 520 Z" fill="url(#rockTop)" />
                <path d="M248 530 l10 22 -6 18 M352 526 l-8 16 10 24" className={styles.rockCrack} />
                <path d="M290 520 q-30 4 -52 0 M312 520 q26 2 44 -2 M300 522 q-6 -6 -22 -8" className={styles.root} />
              </g>

              <g className={styles.treeArt}>
                <Bough n={TREE} />
              </g>
              <g className={styles.fruitLayer}>
                <FruitLayer />
              </g>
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
          <p className={styles.tagline}>{t({ es: 'Tus problemas, resueltos con software', en: 'Your problems, solved with software' })}</p>
        </div>

        {/* ---------- Act 2: devices with real project screens ---------- */}
        <div className={styles.deviceAct}>
          <div className={styles.laptop}>
            <div className={styles.lid}>
              <div className={styles.camDot} />
              <div className={styles.screen}>
                <div className={styles.browserBar}>
                  <span /><span /><span />
                  <em key={active.id}>{t(active.url)}</em>
                </div>
                <div className={styles.screenStack}>
                  {showcaseScreens.map((s, i) => (
                    <div
                      key={s.id}
                      className={`${styles.shot} ${i === screen ? styles.shotActive : ''} ${
                        i === (screen - 1 + showcaseScreens.length) % showcaseScreens.length ? styles.shotPrev : ''
                      }`}
                      style={loadShots ? { '--img': `url("${s.desktop}")` } : undefined}
                    >
                      {loadShots && <img src={s.desktop} alt="" decoding="async" />}
                    </div>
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
            <div className={`${styles.phone} ${phoneIndex < 0 ? styles.phoneAway : ''}`}>
              <div className={styles.phoneBody}>
                <div className={styles.island} />
                <div className={styles.phoneScreen}>
                  {phoneScreens.map((s, i) => (
                    <div
                      key={s.id}
                      className={`${styles.phoneShot} ${i === phoneIndex ? styles.shotActive : ''}`}
                      style={loadShots ? { '--img': `url("${s.mobile}")` } : undefined}
                    >
                      {loadShots && <img src={s.mobile} alt="" decoding="async" />}
                    </div>
                  ))}
                  <div className={styles.glare} />
                </div>
              </div>
            </div>
          )}

          <div className={styles.caption} key={active.id}>
            <strong>{active.name}</strong>
            <span>{t(active.tag)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroShowcase;
