// src/components/layout/MotionEffects.jsx
// Wires up the site-wide motion system defined in src/styles/motion.css:
// scroll reveal for [data-reveal], a scroll progress bar, and the
// cursor spotlight / tilt for [data-spotlight] cards.
import { useEffect, useRef } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MotionEffects = () => {
  const progressRef = useRef(null);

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

  // Scroll progress bar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.setProperty('--scroll-progress', value.toFixed(4));
      }
      // Scroll offset for scroll-linked parallax, set only on the scenes that use it
      const y = String(Math.round(window.scrollY));
      document.querySelectorAll('[data-parallax-scene]').forEach((el) => el.style.setProperty('--scroll-y', y));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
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

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
};

export default MotionEffects;
