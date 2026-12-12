import type { IncomingMessage, ServerResponse } from 'node:http';

export class HttpError extends Error {
  status: number;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
  }
}

export const sendJson = (res: ServerResponse, status: number, body?: unknown) => {
  res.statusCode = status;
  res.setHeader('Cache-Control', 'no-store');
  if (body === undefined) {
    res.end();
    return;
  }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
};

/** Reads a small JSON object; anything else is a 400. */
export const readJson = async (req: IncomingMessage): Promise<Record<string, unknown>> => {
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req as AsyncIterable<Buffer>) {
    size += chunk.length;
    if (size > 4096) throw new HttpError(413, 'too_large');
    chunks.push(chunk);
  }
  try {
    const value: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) return value as Record<string, unknown>;
  } catch {
    /* falls through */
  }
  throw new HttpError(400, 'bad_request');
};

/** A text field, trimmed and cut to size; '' when missing. */
export const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replaceAll('\0', '').trim().slice(0, max) : '';

const header = (req: IncomingMessage, name: string) => {
  const value = req.headers[name];
  return (Array.isArray(value) ? value[0] : value) ?? '';
};

/** Cloudflare passes the visitor's address along; X-Real-IP is nginx's view of it. */
export const clientIp = (req: IncomingMessage) =>
  header(req, 'cf-connecting-ip') || header(req, 'x-real-ip') || req.socket.remoteAddress || '';

export const country = (req: IncomingMessage) => {
  const code = header(req, 'cf-ipcountry').toUpperCase();
  return /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : '';
};

export const isHttps = (req: IncomingMessage) => header(req, 'x-forwarded-proto') === 'https';

export const cookie = (req: IncomingMessage, name: string) =>
  header(req, 'cookie')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1) ?? '';
