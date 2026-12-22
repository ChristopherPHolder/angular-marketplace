import { CookieOptions, Request, Router } from 'express';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { answer, HttpError } from '../http/http-error';
import { RateLimiter } from '../http/rate-limiter';
import { readBody, readText } from '../http/read';
import { SESSION_LENGTH, SessionStore } from './session-store';
import { SESSION_COOKIE, Visitors, requireSignedIn } from './visitor';

const MINUTE = 60 * 1000;
const CONFIRMED_FOR = 10 * MINUTE;

export interface SessionOptions {
  readonly sessions: SessionStore;
  readonly visitors: Visitors;
  /** The market a request says it is in, if there is such a market. */
  readonly marketOf: (request: Request) => string | undefined;
  readonly authentication: (market: string | undefined) => AuthenticationSource;
  /** Somebody signed out, so whatever is still open for them has to stop. */
  readonly onClose?: (sessionId: string) => void;
}

export function sessionRoutes({
  sessions,
  visitors,
  marketOf,
  authentication,
  onClose,
}: SessionOptions): Router {
  const routes = Router();
  const perAccount = new RateLimiter(5, 5 * MINUTE);
  const perAddress = new RateLimiter(30, 5 * MINUTE);

  routes.get('/', (request, response) => {
    // Always 200: having no session is a normal answer to this question.
    response.json(visitors.read(request, marketOf(request)).user ?? null);
  });

  routes.post(
    '/',
    answer(async (request, response) => {
      const body = readBody(request.body);
      const email = readText(body, 'email').trim().toLowerCase();
      const password = readText(body, 'password');
      const address = request.ip ?? '';
      if (perAccount.isBlocked(email) || perAddress.isBlocked(address)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      const market = marketOf(request);
      const person = await authentication(market).signIn({ email, password });
      if (!person) {
        perAccount.count(email);
        perAddress.count(address);
        throw new HttpError(401, "That doesn't match");
      }
      perAccount.clear(email);

      const { session: before } = visitors.read(request, market);
      if (before) end(before.id);
      const session = sessions.open(person, market);
      response.cookie(SESSION_COOKIE, session.id, {
        ...cookieOptions(request),
        maxAge: SESSION_LENGTH,
      });
      response.status(201).json(visitors.of(session, market).user);
    }),
  );

  routes.delete(
    '/',
    answer(async (request, response) => {
      const { session } = requireSignedIn(visitors.read(request, undefined));
      // First ours, so somebody is out even when the provider doesn't answer.
      end(session.id);
      response.clearCookie(SESSION_COOKIE, cookieOptions(request));
      await authentication(session.signedInAt)
        .signOut(session.person)
        .catch((error: unknown) => console.error('[sign out]', error));
      response.status(204).end();
    }),
  );

  routes.post(
    '/confirmation',
    answer(async (request, response) => {
      const { session } = requireSignedIn(visitors.read(request, undefined));
      const { id } = session.person;
      if (perAccount.isBlocked(id)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      const password = readText(readBody(request.body), 'password');
      const source = authentication(session.signedInAt);
      if (!(await source.confirm(id, password))) {
        perAccount.count(id);
        throw new HttpError(422, "That doesn't match");
      }
      session.confirmedUntil = Date.now() + CONFIRMED_FOR;
      response.json({ until: new Date(session.confirmedUntil).toISOString() });
    }),
  );

  return routes;

  function end(id: string): void {
    sessions.close(id);
    onClose?.(id);
  }
}

function cookieOptions(request: Request): CookieOptions {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: request.secure,
    path: '/',
  };
}
