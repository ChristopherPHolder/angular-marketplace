import { randomBytes, timingSafeEqual } from 'node:crypto';
// Teaches Fastify's types about cookies.
import '@fastify/cookie';
import { FastifyReply, FastifyRequest } from 'fastify';
import { HttpError } from './http-error';

const COOKIE = 'XSRF-TOKEN';
const HEADER = 'x-xsrf-token';
const READS = ['GET', 'HEAD', 'OPTIONS'];

declare module 'fastify' {
  interface FastifyContextConfig {
    /** For what can't repeat the token, and says why it doesn't need to. */
    readonly withoutToken?: boolean;
  }
}

/** Gives the browser a random value that only our own pages can read back. */
export function giveToken(request: FastifyRequest, reply: FastifyReply): void {
  if (request.cookies[COOKIE]) return;
  reply.setCookie(COOKIE, randomBytes(24).toString('base64url'), {
    // The app has to read it, so this is the one cookie scripts can see.
    httpOnly: false,
    sameSite: 'strict',
    secure: 'auto',
    path: '/',
  });
}

/** Another site can make a browser send our cookies, but it can't read them. */
export async function refuseForgeries(request: FastifyRequest): Promise<void> {
  if (READS.includes(request.method)) return;
  if (request.routeOptions.config.withoutToken) return;
  const expected = request.cookies[COOKIE];
  const given = request.headers[HEADER];
  if (!expected || typeof given !== 'string' || !isSame(expected, given)) {
    throw new HttpError(403, 'Reload the page and try again');
  }
}

function isSame(a: string, b: string): boolean {
  const [one, other] = [Buffer.from(a), Buffer.from(b)];
  return one.length === other.length && timingSafeEqual(one, other);
}
