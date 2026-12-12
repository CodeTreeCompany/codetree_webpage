// Small API behind nginx: counts visits and serves the numbers to /admin.
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { changePassword, COOKIE, requireUser, signIn, signOut } from './auth.ts';
import { collect } from './collect.ts';
import { pool, prepareDatabase } from './db.ts';
import { cookie, HttpError, readJson, sendJson, text } from './http.ts';
import { getStats, RANGES } from './stats.ts';

type Handler = (req: IncomingMessage, res: ServerResponse, url: URL) => Promise<void>;

// A cross-site form can't send this type, so other websites can't act for a signed-in admin
const requireJson = (req: IncomingMessage) => {
  if (!req.headers['content-type']?.startsWith('application/json')) throw new HttpError(415, 'bad_request');
};

const routes: Record<string, Handler> = {
  'GET /api/health': async (_req, res) => {
    await pool.query('SELECT 1');
    sendJson(res, 200, { ok: true });
  },

  'POST /api/collect': async (req, res) => {
    const data = await readJson(req);
    // Visits made by the team while signed in are not counted
    if (!cookie(req, COOKIE)) await collect(req, data);
    sendJson(res, 204);
  },

  'POST /api/admin/login': async (req, res) => {
    requireJson(req);
    const body = await readJson(req);
    const password = typeof body.password === 'string' ? body.password.slice(0, 200) : '';
    const user = await signIn(req, res, text(body.email, 200).toLowerCase(), password);
    sendJson(res, 200, { email: user.email });
  },

  'POST /api/admin/logout': async (req, res) => {
    requireJson(req);
    await signOut(req, res);
    sendJson(res, 204);
  },

  'POST /api/admin/password': async (req, res) => {
    requireJson(req);
    const user = await requireUser(req);
    const { current, next } = await readJson(req);
    if (typeof current !== 'string' || typeof next !== 'string' || next.length > 200) throw new HttpError(400, 'bad_request');
    await changePassword(req, user, current, next);
    sendJson(res, 204);
  },

  'GET /api/admin/stats': async (req, res, url) => {
    const user = await requireUser(req);
    const days = Number(url.searchParams.get('days'));
    if (!RANGES.includes(days)) throw new HttpError(400, 'bad_request');
    sendJson(res, 200, { email: user.email, ...(await getStats(days)) });
  },
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const route = routes[`${req.method} ${url.pathname}`];
  const run = route ? route(req, res, url) : Promise.reject(new HttpError(404, 'not_found'));
  run.catch((error: unknown) => {
    if (!(error instanceof HttpError)) console.error(`${req.method} ${url.pathname}:`, error);
    if (res.headersSent) res.end();
    else sendJson(res, error instanceof HttpError ? error.status : 500, { error: error instanceof HttpError ? error.message : 'server_error' });
  });
});

await prepareDatabase();
server.listen(4000, () => console.log('Metrics API ready on port 4000'));

const stop = () => {
  server.close(() => void pool.end().then(() => process.exit(0)));
  server.closeIdleConnections();
};
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
