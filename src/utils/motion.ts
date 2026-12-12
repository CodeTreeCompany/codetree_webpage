// src/utils/motion.ts
// Site-wide motion system (styles in src/styles/motion.css), started once per page
// by BaseLayout.astro. Plain DOM code, so it costs no React work:
// scroll reveal for [data-reveal], scroll-linked parallax, pausing off-screen
// animations, and the cursor spotlight / tilt for [data-spotlight] cards.
import { subscribeScrollFrame } from './scrollFrame';

// Astro marks islands that React has not taken over yet with the `ssr` attribute.
// Their markup must stay untouched until then.
const isPending = (el: Element) => el.closest('astro-island[ssr]') !== null;

const initObservers = (reduced: boolean) => {
  const reveal = reduced
    ? null
    : new IntersectionObserver(
        (entries) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            target.classList.add('is-revealed');
            reveal?.unobserve(target);
            const delay = parseFloat(getComputedStyle(target).getPropertyValue('--reveal-delay')) || 0;
            window.setTimeout(() => target.classList.add('reveal-done'), 600 + delay * 1000);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );

  // Pause the CSS animations of sections that are off screen. Looping decorations
  // otherwise keep repainting while nobody can see them.
  const offscreen = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
    { rootMargin: '200px 0px' }
  );

  const watched = new WeakSet<Element>();
  const scan = () => {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      if (isPending(el)) return;
      if (reveal) reveal.observe(el);
      else el.classList.add('is-revealed');
    });
    document.querySelectorAll('main section, main > div, footer').forEach((el) => {
      if (watched.has(el) || isPending(el)) return;
      watched.add(el);
      offscreen.observe(el);
    });
  };
  scan();

  // Also pick up islands as they start and elements added later, once per frame
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['ssr'] });
};

// Scroll offset for scroll-linked parallax, only on the scenes near the screen
const initParallax = () => {
  let last = '';
  subscribeScrollFrame(
    () => String(Math.round(window.scrollY)),
    (y) => {
      if (y === last) return;
      last = y;
      document.querySelectorAll<HTMLElement>('[data-parallax-scene]').forEach((el) => {
        if (!el.closest('.is-offscreen') && !isPending(el)) el.style.setProperty('--scroll-y', y);
      });
    }
  );
};

// Cursor spotlight + gentle tilt (event delegation, at most one update per frame)
const initSpotlight = () => {
  let active: HTMLElement | null = null;
  let point: { card: HTMLElement | null; x: number; y: number } | null = null;

  const clear = () => {
    active?.classList.remove('is-tilting');
    active?.style.removeProperty('--rx');
    active?.style.removeProperty('--ry');
    active = null;
  };

  const update = () => {
    const p = point;
    point = null;
    if (!p) return;
    if (active !== p.card) clear();
    active = p.card;
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const x = p.x - rect.left;
    const y = p.y - rect.top;
    active.style.setProperty('--mx', `${x}px`);
    active.style.setProperty('--my', `${y}px`);
    active.style.setProperty('--ry', `${((x / rect.width - 0.5) * 6).toFixed(2)}deg`);
    active.style.setProperty('--rx', `${((0.5 - y / rect.height) * 6).toFixed(2)}deg`);
    active.classList.add('is-tilting');
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-spotlight]') : null;
      if (!card && !active) return;
      if (!point) requestAnimationFrame(update);
      point = { card, x: e.clientX, y: e.clientY };
    },
    { passive: true }
  );
  document.addEventListener('pointerleave', clear);
};

export const initMotion = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initObservers(reduced);
  initParallax();
  if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) initSpotlight();
};
