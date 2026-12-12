// src/utils/useInView.ts
import { useEffect, useRef, useState } from 'react';

/**
 * Tells whether an element is on screen. With `once` it stays true after the first
 * time, for entrance animations; without it, use it to run loops only while visible.
 */
export const useInView = <T extends Element>(threshold = 0.1, once = false) => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);

  return [ref, inView] as const;
};

/** True when the visitor asked their system for reduced motion. */
export const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
};

/** Turns true the first time `inView` does and stays true. */
export const useSeen = (inView: boolean) => {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);
  return seen;
};
