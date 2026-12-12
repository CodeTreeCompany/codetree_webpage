// Creates an /admin account or replaces a forgotten password:
//   docker compose exec api node src/set-password.ts someone@example.com
import { createInterface } from 'node:readline/promises';
import { pool } from './db.ts';
import { hashPassword, MIN_LENGTH } from './password.ts';

const email = process.argv[2]?.trim().toLowerCase() ?? '';
if (!/^[^\s@,=]+@[^\s@,=]+$/.test(email)) {
  console.error('Usage: node src/set-password.ts someone@example.com');
  process.exit(1);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question(`New password for ${email} (at least ${MIN_LENGTH} characters): `);
rl.close();
if (password.length < MIN_LENGTH) {
  console.error('Too short, nothing was changed.');
  process.exit(1);
}

const { rows } = await pool.query<{ id: number }>(
  `INSERT INTO admin_users (email, password_hash) VALUES ($1, $2)
   ON CONFLICT (email) DO UPDATE SET password_hash = excluded.password_hash RETURNING id`,
  [email, await hashPassword(password)]
);
await pool.query('DELETE FROM admin_sessions WHERE user_id = $1', [rows[0]!.id]);
await pool.end();
console.log(`Done. ${email} can now sign in at /admin.`);
