// src/utils/scrollFrame.ts
// One shared scroll/resize loop for every scroll-linked effect on the page.
// Each frame runs ALL reads (getBoundingClientRect, ...) first and then ALL writes
// (style.setProperty, setState). Separate per-component loops interleave reads and
// writes, which forces the browser to recalculate layout several times per frame,
// the main cause of stutter on phones.
interface Subscription {
  read: () => unknown;
  write: (value: never) => void;
}

const subs = new Set<Subscription>();
let raf = 0;

const run = () => {
  raf = 0;
  const list = [...subs];
  const values = list.map((s) => s.read());
  list.forEach((s, i) => s.write(values[i] as never));
};

const schedule = () => {
  if (!raf) raf = window.requestAnimationFrame(run);
};

/**
 * Subscribe to the shared scroll frame. `read()` must only measure;
 * `write(value)` receives what read returned and may change styles or state.
 * Returns an unsubscribe function.
 */
export function subscribeScrollFrame<T>(read: () => T, write: (value: T) => void): () => void {
  const sub: Subscription = { read, write };
  subs.add(sub);
  if (subs.size === 1) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  schedule();
  return () => {
    subs.delete(sub);
    if (!subs.size) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}
