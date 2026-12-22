import { FastifyPluginAsync } from 'fastify';
import { nothing } from '@marketplace/server/http';
import { accountOf } from './front-door';
import type { DoorOptions } from './session-routes';
import { SMALL, admitted, bodyOf, code } from './session-schemas';
import { linkFor } from './time-codes';
import {
  SignedIn,
  requireConfirmed,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';

/** `/session/second-step`: a code from an app on top of the password. */
export const secondStepRoutes: FastifyPluginAsync<DoorOptions> = async (
  app,
  { door },
) => {
  const mine = ({ session }: SignedIn) =>
    accountOf(session.person, session.signedInAt);

  app.get(
    '/',
    {
      onRequest: signedInOnly,
      schema: {
        response: {
          200: {
            type: 'object',
            properties: {
              isOn: { type: 'boolean' },
              codesLeft: { type: 'integer' },
            },
          },
        },
      },
    },
    async ({ visitor }) =>
      door.secondSteps.stateOf(mine(requireSignedIn(visitor))),
  );

  /** The rest of signing in. */
  app.post<{ Body: { code: string } }>(
    '/',
    {
      bodyLimit: SMALL,
      schema: { body: bodyOf({ code }), response: admitted },
    },
    async (request, reply) => door.finish(request, reply, request.body.code),
  );

  app.post(
    '/key',
    {
      onRequest: signedInOnly,
      schema: {
        response: {
          201: {
            type: 'object',
            properties: { key: { type: 'string' }, link: { type: 'string' } },
          },
        },
      },
    },
    async ({ visitor, currentMarket }, reply) => {
      const confirmed = requireConfirmed(visitor);
      const key = door.secondSteps.offer(mine(confirmed));
      const market = currentMarket?.configuration.name ?? 'Marketplace';
      reply.code(201);
      return { key, link: linkFor(key, market, confirmed.user.name) };
    },
  );

  app.put<{ Body: { code: string } }>(
    '/',
    {
      onRequest: signedInOnly,
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({ code }),
        response: {
          200: {
            type: 'object',
            properties: {
              recoveryCodes: { type: 'array', items: { type: 'string' } },
            },
          },
        },
      },
    },
    async ({ visitor, body }) => {
      const account = mine(requireConfirmed(visitor));
      let recoveryCodes: readonly string[] | undefined;
      door.guard(`code:${account}`, () => {
        recoveryCodes = door.secondSteps.turnOn(account, body.code);
        return recoveryCodes !== undefined;
      });
      return { recoveryCodes };
    },
  );

  app.delete(
    '/',
    { onRequest: signedInOnly, schema: { response: { 204: nothing } } },
    async ({ visitor }, reply) => {
      door.secondSteps.turnOff(mine(requireConfirmed(visitor)));
      reply.code(204);
    },
  );
};
