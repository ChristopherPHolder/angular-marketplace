import { randomBytes, timingSafeEqual } from 'node:crypto';
import { Effect } from 'effect';
import { HttpServerRequest } from 'effect/http';
import { setCookie } from './cookies';
import { Forbidden } from './refusals';

const COOKIE = 'XSRF-TOKEN';
const HEADER = 'x-xsrf-token';
const READS = ['GET', 'HEAD', 'OPTIONS'];

/** Gives the browser a random value that only our own pages can read back. */
export const giveToken = Effect.gen(function* () {
  const { cookies } = yield* HttpServerRequest.HttpServerRequest;
  if (cookies[COOKIE]) return;
  const token = yield* Effect.sync(() => randomBytes(24).toString('base64url'));
  // The app has to read it, so this is the one cookie scripts can see.
  yield* setCookie(COOKIE, token, { httpOnly: false });
});

/** Another site can make a browser send our cookies, but it can't read them. */
export const refuseForgeries = Effect.gen(function* () {
  const { method, cookies, headers } =
    yield* HttpServerRequest.HttpServerRequest;
  if (READS.includes(method)) return;
  const expected = cookies[COOKIE];
  const given = headers[HEADER];
  if (!expected || !given || !isSame(expected, given)) {
    return yield* new Forbidden({ message: 'Reload the page and try again' });
  }
});

function isSame(a: string, b: string): boolean {
  const [one, other] = [Buffer.from(a), Buffer.from(b)];
  return one.length === other.length && timingSafeEqual(one, other);
}
