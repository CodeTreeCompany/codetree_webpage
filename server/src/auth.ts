import { createHash, randomBytes } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { pool } from './db.ts';
import { clientIp, cookie, HttpError, isHttps } from './http.ts';
import { hashPassword, MIN_LENGTH, verifyPassword } from './password.ts';

export const COOKIE = 'codetree_admin';
const SESSION_DAYS = 7;
const WINDOW_MS = 15 * 60_000;
const MAX_PER_ADDRESS = 5;
const MAX_PER_ACCOUNT = 30;

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

// Failed sign-ins in the last 15 minutes, per address and per account
const failures = new Map<string, { count: number; until: number }>();
const recent = (key: string) => {
  const entry = failures.get(key);
  return entry && entry.until > Date.now() ? entry.count : 0;
};
const addFailure = (key: string) =>
  failures.set(key, { count: recent(key) + 1, until: Date.now() + WINDOW_MS });
setInterval(() => {
  for (const [key, entry] of failures) if (entry.until <= Date.now()) failures.delete(key);
}, WINDOW_MS).unref();

/** Throws when there were too many failures; returns how to record the outcome. */
const guard = (req: IncomingMessage, email: string) => {
  const address = `ip:${clientIp(req)}`;
  const account = `account:${email}`;
  if (recent(address) >= MAX_PER_ADDRESS || recent(account) >= MAX_PER_ACCOUNT) {
    throw new HttpError(429, 'too_many_attempts');
  }
  // Counted before the slow check, so parallel guesses can't slip through
  addFailure(address);
  addFailure(account);
  return () => {
    failures.delete(address);
    failures.delete(account);
  };
};

const setCookie = (req: IncomingMessage, res: ServerResponse, token: string, seconds: number) =>
  res.setHeader(
    'Set-Cookie',
    `${COOKIE}=${token}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${seconds}${isHttps(req) ? '; Secure' : ''}`
  );

// Unknown accounts take as long to refuse as wrong passwords, so they can't be told apart
const decoy = await hashPassword(randomBytes(16).toString('hex'));

export interface User {
  id: number;
  email: string;
}

export const signIn = async (req: IncomingMessage, res: ServerResponse, email: string, password: string): Promise<User> => {
  const succeeded = guard(req, email);
  const { rows } = await pool.query<User & { password_hash: string }>(
    'SELECT id, email, password_hash FROM admin_users WHERE email = $1',
    [email]
  );
  const user = rows[0];
  const ok = await verifyPassword(password, user?.password_hash ?? decoy);
  if (!user || !ok) throw new HttpError(401, 'wrong_credentials');
  succeeded();

  const token = randomBytes(32).toString('base64url');
  await pool.query("INSERT INTO admin_sessions VALUES ($1, $2, now() + $3 * interval '1 day')", [
    sha256(token),
    user.id,
    SESSION_DAYS,
  ]);
  setCookie(req, res, token, SESSION_DAYS * 86_400);
  return { id: user.id, email: user.email };
};

export const requireUser = async (req: IncomingMessage): Promise<User> => {
  const token = cookie(req, COOKIE);
  if (!token) throw new HttpError(401, 'signed_out');
  const { rows } = await pool.query<User>(
    `SELECT u.id, u.email FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)]
  );
  if (!rows[0]) throw new HttpError(401, 'signed_out');
  return rows[0];
};

export const signOut = async (req: IncomingMessage, res: ServerResponse) => {
  await pool.query('DELETE FROM admin_sessions WHERE token_hash = $1', [sha256(cookie(req, COOKIE))]);
  setCookie(req, res, '', 0);
};

export const changePassword = async (req: IncomingMessage, user: User, current: string, next: string) => {
  if (next.length < MIN_LENGTH) throw new HttpError(422, 'password_too_short');
  const succeeded = guard(req, user.email);
  const { rows } = await pool.query<{ password_hash: string }>('SELECT password_hash FROM admin_users WHERE id = $1', [user.id]);
  if (!(await verifyPassword(current, rows[0]!.password_hash))) throw new HttpError(403, 'wrong_password');
  succeeded();
  await pool.query('UPDATE admin_users SET password_hash = $1 WHERE id = $2', [await hashPassword(next), user.id]);
  // Signs out every other device
  await pool.query('DELETE FROM admin_sessions WHERE user_id = $1 AND token_hash <> $2', [user.id, sha256(cookie(req, COOKIE))]);
};
