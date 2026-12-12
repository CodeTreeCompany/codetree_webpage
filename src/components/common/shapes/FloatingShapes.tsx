// Decorative CSS-3D objects (glass cubes, gyroscope rings, glowing orbs) that float
// behind a section and drift with scroll. Drop it as the first child of any
// position: relative container. `layout` picks a preset arrangement.
import styles from './FloatingShapes.module.css';

// [type, left%, top%, size(px), depth for scroll parallax, delay(s)]
type Shape = [type: 'cube' | 'ring' | 'orb', left: number, top: number, size: number, depth: number, delay: number];
type ShapeLayout = 'hero' | 'section' | 'sparse';

const LAYOUTS: Record<ShapeLayout, Shape[]> = {
  hero: [
    ['cube', 8, 22, 70, 0.25, 0],
    ['ring', 86, 18, 110, 0.4, 1.2],
    ['orb', 78, 70, 46, 0.15, 0.6],
    ['cube', 92, 62, 38, 0.5, 2],
    ['ring', 4, 70, 70, 0.35, 0.4],
  ],
  section: [
    ['ring', 94, 10, 120, 0.3, 0],
    ['cube', 3, 76, 56, 0.2, 1],
    ['orb', 6, 12, 34, 0.45, 0.5],
  ],
  sparse: [
    ['cube', 95, 82, 48, 0.3, 0],
    ['orb', 2, 20, 30, 0.2, 0.8],
  ],
};

const Cube = () => (
  <div className={styles.cube}>
    {['front', 'back', 'right', 'left', 'top', 'bottom'].map((f) => (
      <span key={f} className={`${styles.face} ${styles[f]}`} />
    ))}
  </div>
);

const Ring = () => (
  <div className={styles.gyro}>
    <span className={styles.ring} />
    <span className={`${styles.ring} ${styles.ring2}`} />
    <span className={`${styles.ring} ${styles.ring3}`} />
  </div>
);

const FloatingShapes = ({ layout = 'section' }: { layout?: ShapeLayout }) => (
  <div className={styles.scene} aria-hidden="true" data-parallax-scene>
    {LAYOUTS[layout].map(([type, left, top, size, depth, delay], i) => (
      <div
        key={`${type}-${i}`}
        className={styles.slot}
        style={{
          left: `${left}%`,
          top: `${top}%`,
          '--size': `${size}px`,
          '--depth': depth,
          '--delay': `${delay}s`,
        }}
      >
        <div className={styles.bob}>
          {type === 'cube' && <Cube />}
          {type === 'ring' && <Ring />}
          {type === 'orb' && <span className={styles.orb} />}
        </div>
      </div>
    ))}
  </div>
);

export default FloatingShapes;
