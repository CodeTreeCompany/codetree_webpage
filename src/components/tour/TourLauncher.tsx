// Decides whether to show the first-visit tour. Returning visitors never download it.
// Open /?tour to see it again.
import { lazy, Suspense, useEffect, useState } from 'react';

const Tour = lazy(() => import('./Tour'));
const SEEN_KEY = 'codetree-tour';
const START_DELAY = 900; // let the page settle first

const TourLauncher = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const replay = new URLSearchParams(location.search).has('tour');
    let seen = true; // without storage it would come back on every visit
    try {
      seen = localStorage.getItem(SEEN_KEY) !== null;
    } catch {
      /* storage unavailable */
    }
    // Someone who followed a link to a section, or is already reading, knows the way
    if (!replay && (seen || location.hash)) return undefined;
    const id = window.setTimeout(() => {
      if (!replay && window.scrollY > 200) return;
      try {
        localStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* storage unavailable */
      }
      setOpen(true);
    }, START_DELAY);
    return () => window.clearTimeout(id);
  }, []);

  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <Tour onClose={() => setOpen(false)} />
    </Suspense>
  );
};

export default TourLauncher;
