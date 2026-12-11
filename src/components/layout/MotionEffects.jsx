// src/components/layout/MotionEffects.jsx
// Wires up the site-wide motion system defined in src/styles/motion.css:
// scroll reveal for [data-reveal], scroll-linked parallax, pausing off-screen
// animations, and the cursor spotlight / tilt for [data-spotlight] cards.
import { useEffect } from 'react';
import { subscribeScrollFrame } from '../../utils/scrollFrame';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MotionEffects = () => {
  // Scroll reveal (also picks up elements added later, e.g. after filtering)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('motion-ready');

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-revealed');
            io.unobserve(el);
            const delay = parseFloat(getComputedStyle(el).getPropertyValue('--reveal-delay')) || 0;
            window.setTimeout(() => el.classList.add('reveal-done'), 900 + delay * 1000);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    const observeAll = () => {
      document
        .querySelectorAll('[data-reveal]:not(.is-revealed)')
        .forEach((el) => io.observe(el));
    };
    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Scroll offset for scroll-linked parallax
  useEffect(() => {
    let last = '';
    return subscribeScrollFrame(
      () => String(Math.round(window.scrollY)),
      (y) => {
        if (y === last) return;
        last = y;
        // Set only on the scenes that use it
        document.querySelectorAll('[data-parallax-scene]').forEach((el) => el.style.setProperty('--scroll-y', y));
      }
    );
  }, []);

  // Pause the CSS animations of sections that are off screen. Looping decorations
  // (glows, floating shapes, gradients) otherwise keep repainting while invisible.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
      { rootMargin: '200px 0px' }
    );
    const watched = new WeakSet();
    const observeAll = () => {
      document.querySelectorAll('main section, main > div, footer').forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Cursor spotlight + gentle tilt (event delegation, desktop pointers only)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let active = null;

    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('[data-spotlight]');
      if (active && active !== card) {
        active.classList.remove('is-tilting');
        active.style.removeProperty('--rx');
        active.style.removeProperty('--ry');
      }
      active = card;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (finePointer) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        card.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
        card.classList.add('is-tilting');
      }
    };

    const onLeave = () => {
      if (active) {
        active.classList.remove('is-tilting');
        active = null;
      }
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return null;
};

export default MotionEffects;
