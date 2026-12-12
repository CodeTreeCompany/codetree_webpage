// 3D "growth staircase" for ¿Por qué elegirnos?
// - Steps of light rising toward a glowing portal (one step per advantage)
// - A metallic CodeTree coin that spins and hops up to the active step
// - A ribbon ring with a second coin rolling along it
// - Slow camera drift plus pointer parallax
import { useRef, type PointerEvent } from 'react';
import type { IconType } from 'react-icons';
import styles from './WhyScene.module.css';

const COIN_LAYERS = 8; // stacked discs give the coin a real edge thickness

const Coin = ({ Icon, className = '' }: { Icon?: IconType; className?: string }) => (
  <div className={`${styles.coin} ${className}`}>
    {Array.from({ length: COIN_LAYERS }, (_, i) => (
      <span key={i} className={styles.coinEdge} style={{ '--z': i }} />
    ))}
    <span className={`${styles.coinFace} ${styles.coinFront}`}>
      {Icon ? <Icon /> : <img src="/assets/logo.webp" alt="" />}
    </span>
    <span className={`${styles.coinFace} ${styles.coinBack}`}>
      <img src="/assets/logo.webp" alt="" />
    </span>
  </div>
);

interface SceneStep<K extends string> {
  key: K;
  title: string;
  icon: IconType;
  color: string;
}

interface WhySceneProps<K extends string> {
  steps: SceneStep<K>[];
  activeIndex: number;
  onSelect: (key: K) => void;
  running?: boolean;
}

const WhyScene = <K extends string>({ steps, activeIndex, onSelect, running = true }: WhySceneProps<K>) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const active = steps[activeIndex];

  const handlePointer = (e: PointerEvent) => {
    const el = sceneRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  const resetPointer = () => {
    sceneRef.current?.style.setProperty('--px', '0');
    sceneRef.current?.style.setProperty('--py', '0');
  };

  return (
    <div
      ref={sceneRef}
      className={styles.scene}
      data-running={running ? 'true' : 'false'}
      style={{ '--active': activeIndex, '--tone': active.color, '--count': steps.length }}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
    >
      {/* Light portal and rays (back layer) */}
      <div className={styles.portal} aria-hidden="true">
        <span className={styles.portalCore} />
        <span className={styles.rays} />
      </div>

      <div className={styles.camera}>
        <div className={styles.world}>
          {/* Light beam across the floor */}
          <span className={styles.beam} aria-hidden="true" />
          <span className={styles.floorGrid} aria-hidden="true" />

          {/* Ribbon ring around the stairs with a coin rolling along it */}
          <div className={styles.ribbon} aria-hidden="true">
            <div className={styles.rollerTrack}>
              <Coin className={styles.roller} />
            </div>
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <button
                type="button"
                key={step.key}
                className={`${styles.step} ${i === activeIndex ? styles.stepActive : ''} ${i < activeIndex ? styles.stepPassed : ''}`}
                style={{ '--i': i, '--c': step.color }}
                onClick={() => onSelect(step.key)}
                aria-label={step.title}
                aria-pressed={i === activeIndex}
              >
                <span className={styles.top}>
                  <Icon className={styles.stepIcon} />
                </span>
                <span className={styles.front} />
                <span className={styles.side} />
              </button>
            );
          })}

          {/* Hero coin: moves to the active step; key re-triggers the hop */}
          <div className={styles.coinSlot}>
            <div key={active.key} className={styles.hop}>
              <span className={styles.coinShadow} />
              <div className={styles.coinUpright}>
                <Coin Icon={active.icon} className={styles.heroCoin} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground bokeh for depth */}
      <span className={`${styles.bokeh} ${styles.b1}`} aria-hidden="true" />
      <span className={`${styles.bokeh} ${styles.b2}`} aria-hidden="true" />
      <span className={`${styles.bokeh} ${styles.b3}`} aria-hidden="true" />

      <div className={styles.label} key={`label-${active.key}`}>
        <span className={styles.labelStep}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
        </span>
        <strong>{active.title}</strong>
      </div>
    </div>
  );
};

export default WhyScene;
