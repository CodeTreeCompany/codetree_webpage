// Saves page views and clicks without identifying anyone. A visitor is a hash of their
// address and browser mixed with a random salt that is thrown away every day, so the
// same person can be counted once per day but not followed from one day to the next.
// The address itself is never written anywhere.
import { createHash, randomBytes } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { pool, TIME_ZONE } from './db.ts';
import { clientIp, country, text } from './http.ts';

const EVENTS = new Set(['whatsapp', 'call', 'email', 'contact_open', 'contact_sent', 'project_open']);
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|facebookexternalhit/i;

let salt = { day: '', value: '' };

const todaysSalt = async () => {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());
  if (salt.day !== day) {
    await pool.query('INSERT INTO daily_salts (day, salt) VALUES ($1, $2) ON CONFLICT DO NOTHING', [
      day,
      randomBytes(32).toString('hex'),
    ]);
    const { rows } = await pool.query<{ salt: string }>('SELECT salt FROM daily_salts WHERE day = $1', [day]);
    salt = { day, value: rows[0]!.salt };
  }
  return salt.value;
};

const device = (agent: string) => {
  if (/ipad|tablet|android(?!.*mobile)/i.test(agent)) return 'tablet';
  return /mobi|iphone/i.test(agent) ? 'phone' : 'computer';
};

/** "google.com" from a full address; '' for direct visits and for our own pages. */
const source = (referrer: string, ownHost: string) => {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    return host === ownHost.split(':')[0]!.replace(/^www\./, '') ? '' : host.slice(0, 100);
  } catch {
    return '';
  }
};

export const collect = async (req: IncomingMessage, data: Record<string, unknown>) => {
  const agent = req.headers['user-agent'] ?? '';
  const path = text(data.path, 200).split(/[?#]/)[0]!;
  if (!agent || BOTS.test(agent) || !path.startsWith('/') || path.startsWith('/admin')) return;

  const visitor = createHash('sha256')
    .update(`${await todaysSalt()}|${clientIp(req)}|${agent}`)
    .digest('base64url')
    .slice(0, 22);

  if (data.type === 'view') {
    await pool.query(
      'INSERT INTO page_views (visitor, path, referrer, country, lang, device) VALUES ($1, $2, $3, $4, $5, $6)',
      [
        visitor,
        path.replace(/(.)\/$/, '$1'),
        source(text(data.referrer, 500), req.headers.host ?? ''),
        country(req),
        data.lang === 'en' ? 'en' : 'es',
        device(agent),
      ]
    );
  } else if (data.type === 'event' && EVENTS.has(String(data.name))) {
    await pool.query('INSERT INTO events (visitor, name, label, path) VALUES ($1, $2, $3, $4)', [
      visitor,
      data.name,
      text(data.label, 80),
      path,
    ]);
  }
};
