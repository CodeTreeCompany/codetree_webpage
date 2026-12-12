// Anonymous visit counting for /admin: no cookies and nothing stored in the browser.
// The server never saves IP addresses (see server/src/collect.ts).
export type MetricEvent =
  | 'whatsapp'
  | 'call'
  | 'email'
  | 'contact_open'
  | 'contact_sent'
  | 'project_open';

const send = (data: Record<string, string>) => {
  // Local development is not a visit, and visitors can opt out in their browser
  const optOut = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
  if (import.meta.env.DEV || optOut) return;
  navigator.sendBeacon?.('/api/collect', JSON.stringify({ path: location.pathname, ...data }));
};

export const track = (name: MetricEvent, label = '') => send({ type: 'event', name, label });

export const initMetrics = () => {
  send({ type: 'view', referrer: document.referrer, lang: document.documentElement.lang });

  // Every plain link to a contact channel, wherever it is on the site
  document.addEventListener('click', (e) => {
    const href = (e.target as Element).closest?.('a[href]')?.getAttribute('href') ?? '';
    if (href.includes('wa.me/')) track('whatsapp');
    else if (href.startsWith('tel:')) track('call');
    else if (href.startsWith('mailto:')) track('email');
  });
};
