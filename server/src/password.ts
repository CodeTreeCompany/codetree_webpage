import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

export const MIN_LENGTH = 10;

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, 32, { N: 2 ** 15, maxmem: 64 * 1024 * 1024 }, (error, key) => (error ? reject(error) : resolve(key)))
  );

/** Stored as scrypt.<salt>.<key>: no $ or = so it can sit in a .env file. */
export const hashPassword = async (password: string) => {
  const salt = randomBytes(16);
  return `scrypt.${salt.toString('base64url')}.${(await derive(password, salt)).toString('base64url')}`;
};

export const verifyPassword = async (password: string, stored: string) => {
  const [, salt = '', key = ''] = stored.split('.');
  const expected = Buffer.from(key, 'base64url');
  const actual = await derive(password, Buffer.from(salt, 'base64url'));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};
