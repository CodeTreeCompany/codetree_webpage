import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import pg from 'pg';

/** Days start and end at midnight in Nicaragua, whatever the server's clock says. */
export const TIME_ZONE = 'America/Managua';

// Connection settings come from the PG* variables in docker-compose.yml
export const pool = new pg.Pool({ max: 5 });
pool.on('error', (error) => console.error('Database connection lost:', error.message));

const createTables = async () => {
  const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
  for (let attempt = 1; ; attempt += 1) {
    try {
      await pool.query(schema);
      return;
    } catch (error) {
      if (attempt === 15) throw error;
      await sleep(2000); // PostgreSQL is still starting
    }
  }
};

/**
 * Creates the accounts listed in ADMIN_USERS ("email=hash,email=hash") the first time.
 * Existing accounts are left alone, so a changed password survives restarts.
 */
const createAccounts = async () => {
  for (const entry of (process.env.ADMIN_USERS ?? '').split(',').filter(Boolean)) {
    const [email = '', hash = ''] = entry.split('=').map((s) => s.trim());
    if (!email || !hash.startsWith('scrypt.')) {
      console.error('ADMIN_USERS has an entry that is not email=hash; skipped');
      continue;
    }
    await pool.query(
      'INSERT INTO admin_users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING',
      [email.toLowerCase(), hash]
    );
  }
};

const cleanUp = async () => {
  await pool.query('DELETE FROM admin_sessions WHERE expires_at < now()');
  // Without its salt, a past day's visitor hashes can't be traced back to anyone
  await pool.query(`DELETE FROM daily_salts WHERE day < (now() AT TIME ZONE '${TIME_ZONE}')::date`);
};

export const prepareDatabase = async () => {
  await createTables();
  await createAccounts();
  await cleanUp();
  setInterval(() => cleanUp().catch((e: Error) => console.error('Clean-up failed:', e.message)), 3_600_000).unref();
};
