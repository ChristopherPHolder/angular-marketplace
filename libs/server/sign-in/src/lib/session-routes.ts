import '@marketplace/server/open-market';
import { FastifyPluginAsync } from 'fastify';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import {
  Credentials,
  accessRules,
} from '@marketplace/core/authentication/util';
import { HttpError, giveToken, nothing } from '@marketplace/server/http';
import { Storage } from '@marketplace/toolkit/storage';
import { accountRoutes } from './account-routes';
import { companyRoutes } from './company-routes';
import { deviceRoutes } from './device-routes';
import { FrontDoor, confirmedFromNow, tooMany } from './front-door';
import { secondStepRoutes } from './second-step-routes';
import { SecondSteps } from './second-steps';
import { SMALL, admitted, bodyOf, password, user } from './session-schemas';
import {
  SessionStore,
  Stay,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';

export interface SessionOptions {
  readonly sessions: SessionStore;
  /** For who has a second step. */
  readonly storage?: Storage;
  readonly authentication: (market: string | undefined) => AuthenticationSource;
  /** Somebody signed out, so whatever is still open for them has to stop. */
  readonly onEnd: (sessionId: string) => void;
}

/** What the routes below `/session` share. */
export interface DoorOptions {
  readonly door: FrontDoor;
  readonly authentication: SessionOptions['authentication'];
}

const DAY = 24 * 60 * 60 * 1000;

/** Only as long as the market allows, whatever a browser asks for. */
function stayFor(
  remember: boolean | undefined,
  mostDays: number,
): Stay | undefined {
  if (!mostDays || remember === undefined) return undefined;
  return remember ? mostDays * DAY : 'while-open';
}

/** `/session`: who is here, signing in and out, and "is it still you?". */
export const sessionRoutes: FastifyPluginAsync<SessionOptions> = async (
  app,
  { sessions, storage, authentication, onEnd },
) => {
  const secondSteps = new SecondSteps(
    Date.now,
    storage?.records('second-steps'),
  );
  const door = new FrontDoor(sessions, secondSteps, onEnd);
  const options: DoorOptions = { door, authentication };
  await app.register(accountRoutes, options);
  await app.register(secondStepRoutes, { ...options, prefix: '/second-step' });
  await app.register(deviceRoutes, { ...options, prefix: '/devices' });
  await app.register(companyRoutes, { ...options, prefix: '/companies' });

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
      bodyLimit: SMALL,
      schema: {
        body: bodyOf(
          {
            email: { type: 'string', minLength: 1, maxLength: 200 },
            password,
          },
          { remember: { type: 'boolean' } },
        ),
        response: admitted,
      },
    },
    async (request, reply) => {
      const email = request.body.email.trim().toLowerCase();
      const { guesses, perAddress } = door;
      if (guesses.isBlocked(email) || perAddress.isBlocked(request.ip)) {
        throw tooMany();
      }
      const market = request.currentMarket?.configuration.market;
      const person = await authentication(market).signIn({
        email,
        password: request.body.password,
      });
      if (!person) {
        guesses.count(email);
        perAddress.count(request.ip);
        throw new HttpError(401, "That doesn't match");
      }
      guesses.clear(email);
      const { rememberDays } = accessRules(
        request.currentMarket?.configuration ?? {},
      );
      return door.admit(request, reply, person, market, {
        stay: stayFor(request.body.remember, rememberDays),
      });
    },
  );

  app.delete(
    '/',
    { onRequest: signedInOnly, schema: { response: { 204: nothing } } },
    async (request, reply) => {
      const { session } = requireSignedIn(request.visitor);
      // First ours, so somebody is out even when the provider doesn't answer.
      door.leave(reply, session);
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
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({ password }),
        response: {
          200: { type: 'object', properties: { until: { type: 'string' } } },
        },
      },
    },
    async (request) => {
      const { session } = requireSignedIn(request.visitor);
      const { id } = session.person;
      // Asking the source takes a while, so this can't be one step like for codes.
      if (door.guesses.isBlocked(id)) throw tooMany();
      const isRight = await authentication(session.signedInAt).confirm(
        id,
        request.body.password,
      );
      door.guard(id, () => isRight);
      session.confirmedUntil = confirmedFromNow();
      return { until: new Date(session.confirmedUntil).toISOString() };
    },
  );
};
