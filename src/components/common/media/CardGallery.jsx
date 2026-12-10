// src/components/common/media/CardGallery.jsx
// Card thumbnail for image-only projects: a slow Ken Burns drift at rest, and on
// hover/focus it plays through the project's images like stories, with progress bars.
import React, { useEffect, useState } from 'react';
import { FaImages } from 'react-icons/fa';
import styles from './CardGallery.module.css';

const STEP_MS = 1600;

const CardGallery = ({ images, alt }) => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const many = images.length > 1;

  useEffect(() => {
    if (!playing || !many) return undefined;
    const t = window.setInterval(() => setActive((i) => (i + 1) % images.length), STEP_MS);
    return () => window.clearInterval(t);
  }, [playing, many, images.length]);

  const start = () => setPlaying(true);
  const stop = () => {
    setPlaying(false);
    setActive(0);
  };

  return (
    <div
      className={`${styles.gallery} ${playing ? styles.playing : ''}`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      style={{ '--step': `${STEP_MS}ms` }}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : ''}
          loading="lazy"
          decoding="async"
          className={`${styles.img} ${i === active ? styles.active : ''}`}
        />
      ))}

      {many && (
        <>
          <div className={styles.bars} aria-hidden="true">
            {images.map((src, i) => (
              <span
                key={src}
                className={`${styles.bar} ${i < active ? styles.done : ''} ${i === active ? styles.current : ''}`}
              />
            ))}
          </div>
          <span className={styles.count}>
            <FaImages /> {images.length}
          </span>
        </>
      )}
    </div>
  );
};

export default CardGallery;
