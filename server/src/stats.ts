import { pool, TIME_ZONE } from './db.ts';

export const RANGES = [7, 30, 90, 365];

// The range is today and the days before it. $1 = number of days.
const TODAY = `(now() AT TIME ZONE '${TIME_ZONE}')::date`;
const START = `((${TODAY} - $1::int + 1)::timestamp AT TIME ZONE '${TIME_ZONE}')`;
const PREVIOUS_START = `((${TODAY} - 2 * $1::int + 1)::timestamp AT TIME ZONE '${TIME_ZONE}')`;
const CONTACT = `name IN ('whatsapp', 'call', 'email', 'contact_sent')`;

interface Count {
  name: string;
  count: number;
}

/** Visitors per value of one column of page_views, most first. */
const breakdown = async (column: 'path' | 'referrer' | 'country' | 'lang' | 'device', days: number) =>
  (
    await pool.query<Count>(
      `SELECT ${column} AS name, count(DISTINCT visitor)::int AS count FROM page_views
       WHERE at >= ${START} GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`,
      [days]
    )
  ).rows;

export const getStats = async (days: number) => {
  const [totals, daily, pages, sources, countries, languages, devices, actions, projects, online] = await Promise.all([
    pool.query(
      `SELECT
         (SELECT count(DISTINCT visitor)::int FROM page_views WHERE at >= ${START}) AS visitors,
         (SELECT count(*)::int FROM page_views WHERE at >= ${START}) AS views,
         (SELECT count(*)::int FROM events WHERE at >= ${START} AND ${CONTACT}) AS contacts,
         (SELECT count(DISTINCT visitor)::int FROM page_views WHERE at >= ${PREVIOUS_START} AND at < ${START}) AS previous_visitors,
         (SELECT count(*)::int FROM page_views WHERE at >= ${PREVIOUS_START} AND at < ${START}) AS previous_views,
         (SELECT count(*)::int FROM events WHERE at >= ${PREVIOUS_START} AND at < ${START} AND ${CONTACT}) AS previous_contacts`,
      [days]
    ),
    pool.query<{ day: string; visitors: number; views: number }>(
      `SELECT to_char(d, 'YYYY-MM-DD') AS day, count(DISTINCT v.visitor)::int AS visitors, count(v.id)::int AS views
       FROM generate_series(${TODAY} - $1::int + 1, ${TODAY}, interval '1 day') d
       LEFT JOIN page_views v ON v.at >= ${START} AND (v.at AT TIME ZONE '${TIME_ZONE}')::date = d::date
       GROUP BY d ORDER BY d`,
      [days]
    ),
    breakdown('path', days),
    breakdown('referrer', days),
    breakdown('country', days),
    breakdown('lang', days),
    breakdown('device', days),
    pool.query<Count>(
      `SELECT name, count(*)::int AS count FROM events
       WHERE at >= ${START} AND name <> 'project_open' GROUP BY 1 ORDER BY 2 DESC, 1`,
      [days]
    ),
    pool.query<Count>(
      `SELECT label AS name, count(*)::int AS count FROM events
       WHERE at >= ${START} AND name = 'project_open' GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`,
      [days]
    ),
    pool.query<{ count: number }>(
      `SELECT count(DISTINCT visitor)::int AS count FROM page_views WHERE at > now() - interval '5 minutes'`
    ),
  ]);
  return {
    days,
    online: online.rows[0]!.count,
    totals: totals.rows[0],
    daily: daily.rows,
    pages,
    sources,
    countries,
    languages,
    devices,
    actions: actions.rows,
    projects: projects.rows,
  };
};
