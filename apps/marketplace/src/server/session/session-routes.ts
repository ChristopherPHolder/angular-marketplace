import { CookieSerializeOptions } from '@fastify/cookie';
import { FastifyPluginAsync } from 'fastify';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { Credentials } from '@marketplace/core/authentication/util';
import { HttpError } from '../http/http-error';
import { giveToken } from '../http/forgery';
import { RateLimiter } from '../http/rate-limiter';
import { nothing } from '../http/schemas';
import { SESSION_LENGTH, SessionStore } from './session-store';
import {
  SESSION_COOKIE,
  requireSignedIn,
  signedInOnly,
  visitorOf,
} from './visitor';

const MINUTE = 60 * 1000;
const CONFIRMED_FOR = 10 * MINUTE;

const COOKIE: CookieSerializeOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: 'auto',
  path: '/',
};

const password = { type: 'string', minLength: 1, maxLength: 200 } as const;

/** Only these reach the browser, whatever a source adds to a person. */
const user = {
  type: ['object', 'null'],
  required: ['id', 'name', 'permissions'],
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    organization: { type: 'string' },
    permissions: { type: 'array', items: { type: 'string' } },
  },
} as const;

export interface SessionOptions {
  readonly sessions: SessionStore;
  readonly authentication: (market: string | undefined) => AuthenticationSource;
  /** Somebody signed out, so whatever is still open for them has to stop. */
  readonly onEnd: (sessionId: string) => void;
}

/** `/session`: who is here, signing in and out, and "is it still you?". */
export const sessionRoutes: FastifyPluginAsync<SessionOptions> = async (
  app,
  { sessions, authentication, onEnd },
) => {
  const perAccount = new RateLimiter(5, 5 * MINUTE);
  const perAddress = new RateLimiter(30, 5 * MINUTE);

  const end = (id: string) => {
    sessions.close(id);
    onEnd(id);
  };

  app.get(
    '/',
    { schema: { response: { 200: user } } },
    async (request, reply) => {
      giveToken(request, reply);
      // Always 200: having no session is a normal answer to this question.
      return request.visitor.user ?? null;
    },
  );

  app.post<{ Body: Credentials }>(
    '/',
    {
      bodyLimit: 4 * 1024,
      schema: {
        body: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', minLength: 1, maxLength: 200 },
            password,
          },
        },
        response: { 201: user },
      },
    },
    async (request, reply) => {
      const email = request.body.email.trim().toLowerCase();
      if (perAccount.isBlocked(email) || perAddress.isBlocked(request.ip)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      const market = request.currentMarket?.configuration.market;
      const person = await authentication(market).signIn({
        email,
        password: request.body.password,
      });
      if (!person) {
        perAccount.count(email);
        perAddress.count(request.ip);
        throw new HttpError(401, "That doesn't match");
      }
      perAccount.clear(email);

      const { session: before } = request.visitor;
      if (before) end(before.id);
      const session = sessions.open(person, market);
      reply.setCookie(SESSION_COOKIE, session.id, {
        ...COOKIE,
        maxAge: SESSION_LENGTH / 1000,
      });
      reply.code(201);
      return visitorOf(session).user;
    },
  );

  app.delete(
    '/',
    { onRequest: signedInOnly, schema: { response: { 204: nothing } } },
    async (request, reply) => {
      const { session } = requireSignedIn(request.visitor);
      // First ours, so somebody is out even when the provider doesn't answer.
      end(session.id);
      reply.clearCookie(SESSION_COOKIE, COOKIE);
      await authentication(session.signedInAt)
        .signOut(session.person)
        .catch((error: unknown) => request.log.error(error, 'sign out'));
      reply.code(204);
    },
  );

  app.post<{ Body: { password: string } }>(
    '/confirmation',
    {
      onRequest: signedInOnly,
      bodyLimit: 4 * 1024,
      schema: {
        body: {
          type: 'object',
          required: ['password'],
          properties: { password },
        },
        response: {
          200: { type: 'object', properties: { until: { type: 'string' } } },
        },
      },
    },
    async (request) => {
      const { session } = requireSignedIn(request.visitor);
      const { id } = session.person;
      if (perAccount.isBlocked(id)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      const source = authentication(session.signedInAt);
      if (!(await source.confirm(id, request.body.password))) {
        perAccount.count(id);
        throw new HttpError(422, "That doesn't match");
      }
      session.confirmedUntil = Date.now() + CONFIRMED_FOR;
      return { until: new Date(session.confirmedUntil).toISOString() };
    },
  );
};
