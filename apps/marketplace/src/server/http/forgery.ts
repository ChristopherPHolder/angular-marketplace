import { randomBytes, timingSafeEqual } from 'node:crypto';
import { RequestHandler } from 'express';
import { readCookie } from './cookies';
import { HttpError } from './http-error';

const COOKIE = 'XSRF-TOKEN';
const HEADER = 'x-xsrf-token';
const READS = ['GET', 'HEAD', 'OPTIONS'];

/** Gives the browser a random value that only our own pages can read back. */
export const giveToken: RequestHandler = (request, response, next) => {
  if (!readCookie(request, COOKIE)) {
    response.cookie(COOKIE, randomBytes(24).toString('base64url'), {
      // The app has to read it, so this is the one cookie scripts can see.
      httpOnly: false,
      sameSite: 'strict',
      secure: request.secure,
      path: '/',
    });
  }
  next();
};

/** Another site can make a browser send our cookies, but it can't read them. */
export const refuseForgeries: RequestHandler = (request, _response, next) => {
  if (READS.includes(request.method)) return next();
  const expected = readCookie(request, COOKIE);
  const given = request.get(HEADER);
  next(
    expected && given && isSame(expected, given)
      ? undefined
      : new HttpError(403, 'Reload the page and try again'),
  );
};

function isSame(a: string, b: string): boolean {
  const [one, other] = [Buffer.from(a), Buffer.from(b)];
  return one.length === other.length && timingSafeEqual(one, other);
}
