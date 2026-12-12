// Presents a still image as if it were a demo:
//  - landscape screenshots sit in a 3D browser window that slowly pans over the page
//  - portrait photos become a tilted 3D print with depth, reflection and a slow zoom
// A blurred copy of the image fills the background so nothing looks letterboxed.
// Each new `src` enters with a 3D swing. Use `key={src}` from the parent to replay it.
import { useState, type SyntheticEvent } from 'react';
import styles from './MediaStage.module.css';

const MediaStage = ({ src, alt = '', label }: { src: string; alt?: string; label?: string }) => {
  const [shape, setShape] = useState<'wide' | 'tall' | null>(null);

  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
    setShape(w >= h * 1.15 ? 'wide' : 'tall');
  };

  return (
    <div className={styles.stage} data-shape={shape || 'loading'}>
      <div className={styles.backdrop} style={{ backgroundImage: `url("${src}")` }} />
      <div className={styles.rig}>
        {shape === 'tall' ? (
          <figure className={styles.print}>
            <img src={src} alt={alt} className={styles.printImg} />
            <span className={styles.printShine} />
          </figure>
        ) : (
          <div className={styles.window}>
            <div className={styles.bar}>
              <span />
              <span />
              <span />
              {label && <em>{label}</em>}
            </div>
            <div className={styles.viewport}>
              <img src={src} alt={alt} className={styles.windowImg} onLoad={onLoad} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaStage;
